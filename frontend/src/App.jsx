import React from 'react';
import './App.css'; // ← make sure your CSS file is linked
import bgImage from '../public/image/image.jpg';
import aboutimage from '../public/image/doctor.jpg';


function App() {
  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="logo">
          <p><i className="fas fa-user"></i> fidele</p>
          <p><i className="fas fa-phone"></i> +0787121787</p>
          <p><i className="fas fa-envelope"></i> niyonsengafidele1@gmail.com</p>
          <p><i className="fas fa-map-marker-alt"></i> Kigali, Rwanda</p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <div className="nav-links">
          <a href="#">HOME</a>
          <a href="#">ABOUT</a>
          <a href="#">CONTACT</a>
           <a href="#">login</a>
            <a href="#">Registartion</a>
        </div>

        <div className="site-name">Patient Follow-up System</div>

        <div className="social-icons">
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-whatsapp"></i></a>
          <a href="#"><i className="fab fa-youtube"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-tiktok"></i></a>
        </div>
      </div>





      <section className="home">
  <div className="home-content">
    <h1>Responsiviness web site</h1>
    <p>
      Medi is a modern medical website template with a straightforward design. 
      The intuitive homepage design directs the user to the corresponding pages.
      Important information are moved as high as possible so that 
      the user doesn’t have to scroll a lot to find necessary information.
      The appointment booking form opens as a lightbox popup; hence,
      users can access booking forms easily from any page.
      Premium-looking icons add richness to the overall look of the website. 
      The creator has bundled all images and icons in the download file to let you easily 
      edit this template. Using a professional, free doctor website template like this 
      will save you time and money.
    </p>
    <button>Get Started</button>
  </div>
</section>


      <section className='about-section'>

       <div  className='about-text'>
           Medi is a modern medical website template with a straightforward design. 
        The intuitive homepage design directs the user to the corresponding pages.
         Important information are moved as high as possible so that the user doesn
          have to scroll a lot to find necessary information.
           The appointment booking form opens as a lightbox popup; hence, 
           users can access booking forms easily from any page. 
           Premium-looking icons add richness to the overall look of the website.
            The creator has bundled all images and icons in the download file to let you easily edit this template.
         Using a professional, free doctor website template like this will save you time and money.

        </div>

        <div className='about-image'>

          <img src={aboutimage}/>


        </div>
      </section>



      <section className='card-section'>
  <div  className='card-container'>

  



   <div class="card">
          <div class="card-staff">
            <h2>Doctors</h2>
            </div>

             <div class="card-image">
          <img src={aboutimage} />
          </div>

           <div class="card-text">
            <p>
              A doctor is a healthcare professional
               who practices medicine, aiming to promote, 
               maintain, or restore health through diagnosis,
                treatment, and prevention of illness and injury.
                 They can specialize in various fields or provide general care.
                  Physicians typically examine patients, take medical histories, 
                  order tests, and develop treatment plans. 

              </p>
            </div>
  </div>


     <div class="card">
          <div class="card-staff">
            <h2>Doctors</h2>
            </div>

             <div class="card-image">
          <img src={aboutimage} />
          </div>

           <div class="card-text">
            <p>
              A doctor is a healthcare professional
               who practices medicine, aiming to promote, 
               maintain, or restore health through diagnosis,
                treatment, and prevention of illness and injury.
                 They can specialize in various fields or provide general care.
                  Physicians typically examine patients, take medical histories, 
                  order tests, and develop treatment plans. 

              </p>
            </div>
  </div>



     <div class="card">
          <div class="card-staff">
            <h2>Doctors</h2>
            </div>

             <div class="card-image">
          <img src={aboutimage} />
          </div>

           <div class="card-text">
            <p>
              A doctor is a healthcare professional
               who practices medicine, aiming to promote, 
               maintain, or restore health through diagnosis,
                treatment, and prevention of illness and injury.
                 They can specialize in various fields or provide general care.
                  Physicians typically examine patients, take medical histories, 
                  order tests, and develop treatment plans. 

              </p>
            </div>
  </div>
  </div>




</section>
<div className='bootom-information'>
  <div className='info-container'>
  <div className='letft-info'>
    <div className='title'>
      <h1>Patient Follow up System</h1>
      </div>
      <div className='menu'>

        <ul className='left-menu'>
          <li><a href='#'>HOME</a></li>
          <li><a href='#'>HOME</a></li>
          <li><a href='#'>HOME</a></li>

        </ul>
      </div>
      <div className='icons'>
         <a href="https://www.instagram.com/yourprofile" target="_blank"><i class="fab fa-instagram"></i></a>
  <a href="https://www.facebook.com/yourpage" target="_blank"><i class="fab fa-facebook-f"></i></a>
  <a href="https://wa.me/yourwhatsapplink" target="_blank"><i class="fab fa-whatsapp"></i></a>
  <a href="https://www.youtube.com/yourchannel" target="_blank"><i class="fab fa-youtube"></i></a>
  <a href="https://twitter.com/yourhandle" target="_blank"><i class="fab fa-twitter"></i></a>
  <a href="https://www.tiktok.com/@yourtiktok" target="_blank"><i class="fab fa-tiktok"></i></a>
        </div>
        <div class="logo-information">


                <li><i class="fas fa-user"></i>: fidele</li>
<li><i class="fas fa-phone"></i>: +0787121787</li>
<li><i class="fas fa-envelope"></i>: niyonsengafidele1@gmail.com</li>
<li><i class="fas fa-map-marker-alt"></i>: kigali, Rwanda</li>
        </div>
    
    </div>


    <div className='right-info'>

      
    </div>



    <div className='right-info' id='map'>
      <h3>📍 Our Location</h3>
      
        <div className='map-container'>


      </div>
    </div>

  </div>


</div>


<div className='footer'>
  <div className='footer-container'>

    <p style={{color:'white'}}><center>&copy; 2025 patient Follow-up system. All rights reserved.</center></p>

  </div>
  
  </div>






   
                 





    </>

    
  );
}

export default App;
