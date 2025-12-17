from django.utils.translation import activate

class LanguageMiddleware:
    def __init__(self,get_response):
        self.get_response = get_response
    def __call__(self,request):
        path = request.path.strip("/").split("/")
        lang = path[0] if path else "uz"

        if lang not in ["uz", "ru"]:
            lang = "uz"
        activate(lang)
        request.LANG = lang
        return self.get_response(request)