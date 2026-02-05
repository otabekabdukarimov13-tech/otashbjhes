const CHAT_ID = "8490573373";
const TOKEN = "8426351452:AAE4wUpwJzC8O5lpiq3GsT2WGas7G2XSrhY"

document.getElementById('contactForm').addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const comment = document.getElementById('comment').value;


    const message = `
        📩 Yangi forma:
        👤 Ism: ${name}
        📧 Email: ${email}
        💬 Comment: ${comment}
    `;

    const url = `https://api.telegram.org/bot${TOKEN}/sendMessage`;


    fetch(url, {
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message
        })
    }).then(res => {
        alert("Xabar yuborildi! ❤️")
        console.log(res);
        document.getElementById('contactForm').reset();
    }).catch(err => {
        alert("Xatolik ❌");
        console.error(err);
    })

})
