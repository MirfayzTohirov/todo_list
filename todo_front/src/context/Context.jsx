import { createContext, useState } from "react"
import { ru, uz } from "../language"
import { useEffect } from "react"
import axios from "axios"

export const Context = createContext()

function ContextProvider({ children }) {
  const [flag, setFlag] = useState(false)
  const [lang, setLang] = useState(ru)
  const [value, setValue] = useState('')
  const [data, setData] = useState([])
  const [dataEdit, setDataEdit] = useState({ item: {}, edit: false })
  const [active, setActive] = useState(false)
  const [title_uz, setUzTitle] = useState('')
  const [content_uz, setUzContent] = useState('')
  const [title_ru, setRuTitle] = useState('')
  const [content_ru, setRuContent] = useState('')
  const [url, setUrl] = useState('ru')

  const getData = () => {
    axios.get(`${import.meta.env.VITE_APP_API_URL}/${url}/todos/`)
      .then((res) => res.data)
      .then((data) => {
        setData(data);
      })
      .catch((err) => alert(err));
  };

  function changeLang(til) {
    til == 'ru' ? setLang(ru) : setLang(uz)
    til == 'ru' ? setUrl('ru') : setUrl('uz')
    setFlag(!flag)
  }


  useEffect(() => {
    getData()
  }, [url])

  function addData() {
    axios.post(`${import.meta.env.VITE_APP_API_URL}todos/`, {
      title_uz: title_uz,
      title_ru: title_ru,
      description_uz: content_uz,
      description_ru: content_ru,
    })
      .then((res) => {
        if (res.status === 201) alert("Note created!");
        else alert("Failed to make note.");
        getData();
      })
      .catch((err) => {
        console.log(err);

      });
  }

  function deleteData(id) {
    axios.delete(`${import.meta.env.VITE_APP_API_URL}todos/delete/${id}/`)
      .then((res) => {
        if (res.status === 204) alert("Note deleted!");
        else alert("Failed to delete note.");
        getData();
      })
      .catch((error) => alert(error));
  }

  function updateData(id, el) {
    const payload = {
      title_uz: el.title_uz ?? "",
      description_uz: el.description_uz ?? "",
      title_ru: el.title_ru ?? "",
      description_ru: el.description_ru ?? "",
    };

    axios
      .put(`${import.meta.env.VITE_APP_API_URL}todos/update/${id}/`, payload)
      .then((res) => {
        if (res.status === 200) alert("Note updated!");
        getData();

        setDataEdit({ item: {}, edit: false });

        setUzTitle("");
        setUzContent("");
        setRuTitle("");
        setRuContent("");
      })
      .catch((err) => console.log(err));
  }

  function editData(el) {
    console.log(el);
    
    setActive(true)
    setDataEdit({
      item: el,
      edit: true
    })
    setUzTitle(el.title_uz)
    setUzContent(el.description_uz)
    setRuTitle(el.title_ru)
    setRuContent(el.description_ru)
  }

  return (
    <Context.Provider value={{ flag, lang, changeLang, value, setValue, data, addData, deleteData, active, setActive, editData, updateData, dataEdit, setDataEdit, title_uz, setUzTitle, content_uz, setUzContent, title_ru, setRuTitle, content_ru, setRuContent }}>
      {children}
    </Context.Provider>
  )
}

export default ContextProvider