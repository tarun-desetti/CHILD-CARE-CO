function Footer() {
  return (
    <footer data-stellar-background-ratio="5">
      <div className="container">
        <div className="row">
          <div className="col-md-4 col-sm-4">
            <div className="footer-thumb"> 
              <h4 className="wow fadeInUp" data-wow-delay="0.4s"><u style={{ color: '#30C1C1' }}>Contact Info</u></h4>
              <p>Contact us for expert children's therapy services. Call, email, or visit us for support, guidance, and personalized care.</p>
              <div className="contact-info">
                <p><i className="fa fa-phone"></i> 988-789-1269</p>
                <p><i className="fa fa-envelope-o"></i> <a href="mailto:childcareco79@gmail.com">childcareco79@gmail.com</a></p>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-4"> 
            <div className="footer-thumb"> 
              <h4 className="wow fadeInUp" data-wow-delay="0.4s"><u style={{ color: '#30C1C1' }}>Latest News</u></h4>
              <div className="latest-stories">
                <div className="stories-image">
                  <img src="/images/news-image.jpg" className="img-responsive" alt="Behavioral Therapy and Speech Therapy Services" />
                </div>
                <div className="stories-info">
                  <h5>Neurofeedback Therapy</h5>
                  <span>March 02, 2024</span>
                </div>
              </div>
              <div className="latest-stories">
                <div className="stories-image">
                  <img src="/images/news-image.jpg" className="img-responsive" alt="Behavioral Therapy and Speech Therapy Services" />
                </div>
                <div className="stories-info">
                  <h5>Robotic Therapy Assistants</h5>
                  <span>February 20, 2025</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-4"> 
            <div className="footer-thumb">
              <div className="opening-hours">
                <h4 className="wow fadeInUp" data-wow-delay="0.4s"><u style={{ color: '#30C1C1' }}>Opening-hours</u></h4>
                <p>Monday - Friday <span>06:00 AM - 10:00 PM</span></p>
                <p>Saturday <span>09:00 AM - 08:00 PM</span></p>
                <p>Sunday <span>Closed</span></p>
              </div> 
              <ul className="social-icon">
                <li><a href="https://www.facebook.com/profile.php?id=100076165399094" target="_blank" rel="noreferrer" className="fa fa-facebook-square"></a></li>
                <li><a href="https://x.com/FindANanny4U" target="_blank" rel="noreferrer" className="fa fa-twitter"></a></li>
                <li><a href="https://www.instagram.com/childcarecouncil?igsh=MXNqams5Nzh1bHR2bw==" target="_blank" rel="noreferrer" className="fa fa-instagram"></a></li>
              </ul>
            </div>
          </div>

          <div className="col-md-12 col-sm-12 border-top">
            <div className="col-md-4 col-sm-6">
              <div className="copyright-text"> 
                <p>Copyright &copy; 2025 Child Care Co.</p>
              </div>
            </div>
            <div className="col-md-2 col-sm-2 text-align-center">
              <div className="angle-up-btn"> 
                <a href="#top" className="smoothScroll"><i className="fa fa-angle-up"></i></a>
              </div>
            </div>   
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
