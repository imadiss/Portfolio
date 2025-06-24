import React from 'react'
import './Contact.css'
import Email from '../../assets/images/Email.png'
import Phone from '../../assets/images/phone.png'
import GitHub from '../../assets/images/GitHub.png'
import LinkedIn from '../../assets/images/LinkedIn.png'
import Location from '../../assets/images/Location.png'

const Contact = () => {

    const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "714e3035-e21a-4558-ab1a-d8ba7f3a5f06");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      console.log("Success", res);
        document.getElementById("Email-form").addEventListener("submit", function (event){
            let msg=document.getElementById("msg")
            let name=document.getElementById("name")
            let email=document.getElementById("email")
            let message=document.getElementById("message")

            msg.textContent="Email sent successfully!"
            msg.style.color="green"
            msg.style.fontFamily="outfit"

            name.value=""
            email.value=""
            message.value=""

            setTimeout(function (){
                msg.textContent=""
            },2000)
        })
    }

    else{
        document.getElementById("Email-form").addEventListener("submit", function (event){
            let msg=document.getElementById("msg")
            let name=document.getElementById("name")
            let email=document.getElementById("email")
            let message=document.getElementById("message")

            msg.textContent="Error sending email. Please try again."
            msg.style.color="red"
            msg.style.fontFamily="outfit"
        })
    }
  };

  return (
    <section id='Contact' >
      <h5 className='Contact-title'>Get in touch</h5>
      <div className='contact-sections'>
        <div className="infos">
            <h5>Let's Talk</h5>
            <p>Please feel free to contact me anytime.</p>
            <div className="item-contact">
                <img src={Email} alt="" />
                <p>aimadassami@gmail.com</p>
            </div>
            <div className="item-contact">
                <img src={Phone} alt="" />
                <p>+212 762367176</p>
            </div>
            <div className="item-contact">
                <img src={GitHub} alt="" />
                <a href="https://github.com/imadiss" target="_blank"><p>GitHub</p></a>
            </div>
            <div className="item-contact">
                <img src={LinkedIn} alt="" />
                <a href="https://www.linkedin.com/in/aimad-assami-5b6ba4288/" target="_blank"><p>LinkedIn</p></a>
            </div>
            <div className="item-contact">
                <img src={Location} alt="" />
                <p>Tiznit, Agadir, Morocco</p>
            </div>
        </div>
        <form className="email-me" onSubmit={onSubmit} id='Email-form'>
            <input type="text" placeholder='Enter your name' name='name' id='name' required/>
            <input type="email" placeholder='Enter your email' name='email' id='email' required/>
            <textarea type="text" placeholder='Enter your message' name='message' id='message' required/>
            <button type='submit'>Submit</button>
            <p id="msg"></p>
        </form>
      </div>
    </section>
  )
}

export default Contact
