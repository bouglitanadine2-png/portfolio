function alpha(ch) {
    for (let i = 0; i < ch.length; i++) {
        let c = ch.charAt(i).toUpperCase();
        // تحقق إذا الحرف خارج النطاق A-Z
        if (c < 'A' || c > 'Z') {
            return false; // يعني فيه حرف موش أبجدي
        }
    }
    return true; // الكل أبجدي
}

function valide() {
    let nom = document.getElementById("nom").value.trim();

    if (!alpha(nom)) {
        alert("Le nom doit être alphabétique !");
        return false; // باش ما يكمّليش الفورم
    }

    
    return true;
}
