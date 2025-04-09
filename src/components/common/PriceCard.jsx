import React from 'react';
import SecondTitle from './SecondTitle';
import CommonBtn from './CommonBtn';
import { Link } from 'react-router-dom';

const PriceCard = ({
    title,
    price,
    highlight,
    listData = [],
    buttonText = 'Create your listing',
    cardStyle = '',
    btnStyle = '',
    textColor = 'text-gray-500'
}) => {
    return (
        <div className={`p-5 rounded-3xl ${cardStyle} space-y-4 md:space-y-16`}>
            <div className="">
                <p className="font-bold text-lg">{title}</p>

                <SecondTitle>{price}</SecondTitle>

                {highlight && <p className="text-sm text-gray-700 mb-3">{highlight}</p>}
            </div>

            <ul className={`list-disc list-inside ${textColor} space-y-1 mb-6`}>
                {listData.map((item, index) => (
                    <li key={index} className="text-left">{item}</li>
                ))}
            </ul>

            <div className="flex justify-center">
                <Link to={'/signup'}>
                    <CommonBtn className={btnStyle}>
                        {buttonText}
                    </CommonBtn>
                </Link>
            </div>
        </div>
    );
};

export default PriceCard;
