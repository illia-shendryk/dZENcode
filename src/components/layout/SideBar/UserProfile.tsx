import React, { useRef, useState } from "react";
import "../../../styles/layout/userProfile.scss"
import defaultAvatarProfile from "../../../assets/images/defaultAvatarProfile.svg";

const UserProfile: React.FC = () => {
    const [avatar, setAvatar] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setAvatar(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleSettingsClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="user-profile">
            <div className="user-profile__avatar">
                <img
                    className="user-profile__avatar-image"
                    src={avatar || defaultAvatarProfile}
                    alt="User Avatar"
                />
                <button
                    className="user-profile__settings-button"
                    onClick={handleSettingsClick}
                    type="button"
                >
                    <svg className="user-profile__settings-icon">
                        <use href="/sprite.svg#icon-profile-settings" />
                    </svg>
                </button>
            </div>

            <input
                className="user-profile__file-input"
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
            />
        </div>
    );
};

export default UserProfile;