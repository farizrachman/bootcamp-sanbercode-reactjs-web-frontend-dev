import React from 'react';
import { Carousel } from 'antd';

function Header() {

    const contentStyle = {
        height: '450px',
        color: '#fff',
        lineHeight: '160px',
        textAlign: 'center',
        background: '#364d79',
    };

    const imgCarousel = [
        {
            id: 1,
            uri: "../images/alam.jpg"
        },
        {
            id: 2,
            uri: "../images/alam-2.jpg"
        },
        {
            id: 3,
            uri: "../images/alam-3.jpg"
        }
    ];

    return (
        <Carousel autoplay>
                {/* <h3 style={contentStyle}></h3> */}
                {imgCarousel.map(img => (
                    <div key={img.id}>
                        <img src={img.uri} /* className="w-24" */ alt="" style={contentStyle} className="w-full object-cover object-center"/>
                    </div>
                ))}
        </Carousel>
    )
}

export default Header;