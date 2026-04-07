import React, { useEffect } from 'react';
import counterBottomShape from '../../assets/img/home-1/service/bottom-shape.png';

const CounterSection = () => {
    useEffect(() => {
        // window එකේ jQuery තියෙනවද කියලා check කරලා එකක් හදාගන්නවා
        const jQuery = window.jQuery || window.$;
        
        if (window.WOW) {
            const wow = new window.WOW({
                boxClass: 'wow',
                animateClass: 'animated',
                offset: 0,
                mobile: true,
                live: false
            });
            wow.init();
        }

        // $ වෙනුවට jQuery variable එක පාවිච්චි කරනවා error එක නැති කරන්න
        if (jQuery && jQuery.fn && jQuery.fn.appear) {
            jQuery('.odometer').appear(function() {
                const odo = jQuery(".odometer");
                odo.each(function() {
                    const countNumber = jQuery(this).attr("data-count");
                    jQuery(this).html(countNumber);
                });
            });
        } else {
            // පට්ට slow network එකක් නිසා තාම load වෙලා නැත්නම් අංක ටික පෙන්වනවා
            const odo = document.querySelectorAll(".odometer");
            odo.forEach(el => {
                el.innerHTML = el.getAttribute("data-count");
            });
        }
    }, []);

    return (
        <section className="counter-section-3 section-padding fix">
            <div className="bottom-shape">
                <img src={counterBottomShape} alt="img" />
            </div>
            <div className="container">
                <div className="counter-wrapper-3">
                    <div className="counter-box-items wow fadeInUp" data-wow-delay=".2s">
                        <div className="icon">
                            <i className="flaticon-delivery"></i>
                        </div>
                        <div className="content">
                            <h2><span className="odometer" data-count="6984">00</span>+</h2>
                            <p>Agriculture Products</p>
                        </div>
                    </div>
                    <div className="line"></div>

                    <div className="counter-box-items wow fadeInUp" data-wow-delay=".4s">
                        <div className="icon">
                            <i className="flaticon-leaf-1"></i>
                        </div>
                        <div className="content">
                            <h2><span className="odometer" data-count="69">00</span>K+</h2>
                            <p>Agriculture Products</p>
                        </div>
                    </div>
                    <div className="line"></div>

                    <div className="counter-box-items wow fadeInUp" data-wow-delay=".6s">
                        <div className="icon">
                            <i className="flaticon-like"></i>
                        </div>
                        <div className="content">
                            <h2><span className="odometer" data-count="98">00</span>%</h2>
                            <p>Satisfied Clients</p>
                        </div>
                    </div>
                    <div className="line"></div>

                    <div className="counter-box-items wow fadeInUp" data-wow-delay=".8s">
                        <div className="icon">
                            <i className="flaticon-farmer"></i>
                        </div>
                        <div className="content">
                            <h2><span className="odometer" data-count="34">00</span>+</h2>
                            <p>Expert Farmers</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CounterSection;