import React from 'react';
import '../../../styles/common/products/productRowTitle.scss';
import smartphoneImg from "../../../assets/images/categories/smartphoneImg.svg";
import tvImg from "../../../assets/images/categories/tvImg.svg";
import audioImg from "../../../assets/images/categories/audioImg.svg";
import computerImg from "../../../assets/images/categories/computerImg.svg";
import cameraImg from "../../../assets/images/categories/cameraImg.svg";
import { ProductCategory } from '@/types/Constants';

interface ProductRowTitleProps {
    name: string;
    category: string;
}

const getCategoryImage = (category: string) => {
    switch (category) {
        case ProductCategory.Smartphones:
            return smartphoneImg;
        case ProductCategory.TVs:
            return tvImg;
        case ProductCategory.Audio:
            return audioImg;
        case ProductCategory.Computers:
            return computerImg;
        case ProductCategory.Video:
            return cameraImg;
        default:
            return tvImg;
    }
};

const ProductRowTitle: React.FC<ProductRowTitleProps> = ({ name, category }) => {
    const imageSrc = getCategoryImage(category);
    return (
        <div className="product-row-title">
            <div className="product-row-title__indicator">
                <div className="product-row-title__status-dot"></div>
                <img className="product-row-title__image" src={imageSrc} />
            </div>

            <div className="product-row-title__info">
                <div className="product-row-title__name">{name}</div>
            </div>
        </div>
    );
};

export default ProductRowTitle;