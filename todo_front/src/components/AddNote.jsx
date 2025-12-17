import { useContext } from "react"
import { FaPencilAlt } from "react-icons/fa"
import { Context } from "../context/Context";

function AddNote() {
    const {lang,addData,active,setActive,dataEdit,setDataEdit,updateData,title_uz, setUzTitle, content_uz, setUzContent, title_ru, setRuTitle, content_ru, setRuContent} = useContext(Context)

    function addOpen() {
        setActive(!active)
        setUzTitle("")
        setUzContent("")
        setRuTitle("")
        setRuContent("")
        setDataEdit({item:{},edit:false})
    }

    function onSubmit(e) {
        e.preventDefault()
        if (title_uz.trim() != "" || content_uz.trim() != "" || title_ru.trim() != "" || content_ru.trim() != "") {
            const newNote = {
                id:new Date().getTime().toString(),
                date:new Date().toLocaleDateString(),
                title_uz:title_uz,
                description_uz:content_uz,
                title_ru:title_ru,
                description_ru:content_ru
            }
            if (dataEdit.edit) {
                updateData(dataEdit.item.id,newNote)
            }else{
                addData();
            }
            setActive(false)
            setUzTitle("")
            setUzContent("")
            setRuTitle("")
            setRuContent("")
        }
    }
    return (
        <>
            <button className="add__open" onClick={addOpen}><FaPencilAlt /></button>
            <div className={`add ${active && 'active'}`}>
                <div className="add__card">
                    <form className="add__form" onSubmit={onSubmit}>
                        <h2 className="add__title">{lang.addNote}</h2>
                        <label className="add__label">
                            Title
                            <input 
                                type="text" 
                                className="add__input" 
                                placeholder="Title"
                                value={title_uz || ""}
                                onChange={(e)=>setUzTitle(e.target.value)}
                            />
                        </label>
                        <label className="add__label">
                            Content
                            <input 
                                type="text" 
                                className="add__input" 
                                placeholder="Content"
                                value={content_uz || ""}
                                onChange={(e)=>setUzContent(e.target.value)}
                            />
                        </label>
                        <label className="add__label">
                            Заголовок
                            <input 
                                type="text" 
                                className="add__input" 
                                placeholder="Заголовок"
                                value={title_ru || ""}
                                onChange={(e)=>setRuTitle(e.target.value)}
                            />  
                        </label>
                        <label className="add__label">
                            Содержание
                            <input 
                                type="text" 
                                className="add__input" 
                                placeholder="Содержание"
                                value={content_ru || ""}
                                onChange={(e)=>setRuContent(e.target.value)}
                            />
                        </label>
                        <div className="add__btn">
                            <button className="add__cancel-btn" onClick={addOpen}>{lang.cancel}</button>
                            <button type="submit" className="add__add-btn">{dataEdit.edit ? lang.update : lang.add}</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddNote