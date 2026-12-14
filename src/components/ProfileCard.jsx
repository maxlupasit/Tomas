import { useState } from "react";
import useUserProfile from "../hooks/useUserProfile";
import { useUser } from "../context/UserContext";

function ProfileCard() {
  const { userName, avatar } = useUserProfile();
  const { setUserName, setAvatar, profileInfo, setProfileInfo } = useUser();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: userName,
    avatarUrl: avatar,
    nickname: profileInfo.nickname || "",
    role: profileInfo.role || "",
    city: profileInfo.city || "",
    birthday: profileInfo.birthday || "",
    contact: profileInfo.contact || "",
    bio: profileInfo.bio || "",
    skillsText: (profileInfo.skills || []).join(", ")
  });

  const openEditor = () => {
    setFormData({
      name: userName,
      avatarUrl: avatar,
      nickname: profileInfo.nickname || "",
      role: profileInfo.role || "",
      city: profileInfo.city || "",
      birthday: profileInfo.birthday || "",
      contact: profileInfo.contact || "",
      bio: profileInfo.bio || "",
      skillsText: (profileInfo.skills || []).join(", ")
    });
    setIsEditing(true);
  };

  const handleAvatarFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFormData((prev) => ({ ...prev, avatarUrl: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const cleanName = formData.name.trim() || "Пользователь";
    const parsedSkills = formData.skillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    setUserName(cleanName);
    setAvatar(formData.avatarUrl.trim());
    setProfileInfo({
      nickname: formData.nickname.replace(/^@+/, "").trim() || "user",
      role: formData.role.trim(),
      city: formData.city.trim(),
      birthday: formData.birthday.trim(),
      contact: formData.contact.trim(),
      bio: formData.bio.trim(),
      skills: parsedSkills
    });
    setIsEditing(false);
  };

  return (
    <section className="profile-card">
      {!isEditing ? (
        <div className="profile-view">
          <div className="profile-top-row">
            <div className="user-head-box">

              <div className="avatar">
                {avatar ? (
                  <img
                    src={avatar}
                    alt="Аватар пользователя"
                    className="profile-avatar"
                  />
                ) : (
                  <div className="avatar-placeholder">
                    {userName.charAt(0).toUpperCase() || "?"}
                  </div>
                )}
              </div>

              <div className="profile-info">
                <div className="profile-name-line">
                  <h2>{userName}</h2>
                  {profileInfo.role && (
                    <span className="profile-role-badge">{profileInfo.role}</span>
                  )}
                </div>
                <p className="profile-handle">@{profileInfo.nickname || "nickname"}</p>
              </div>
            </div>

            <button
              type="button"
              className="edit-profile-btn"
              onClick={openEditor}
            >
              ✎ Редактировать
            </button>
          </div>

          {profileInfo.bio && (
            <p className="profile-bio">{profileInfo.bio}</p>
          )}

          <div className="profile-meta-grid">
            {profileInfo.city && (
              <div className="profile-meta-item">
                <span>Город</span>
                <strong>{profileInfo.city}</strong>
              </div>
            )}
            {profileInfo.birthday && (
              <div className="profile-meta-item">
                <span>День рождения</span>
                <strong>{profileInfo.birthday}</strong>
              </div>
            )}
            {profileInfo.contact && (
              <div className="profile-meta-item">
                <span>Контакт</span>
                <strong>{profileInfo.contact}</strong>
              </div>
            )}
          </div>

          {profileInfo.skills && profileInfo.skills.length > 0 && (
            <div className="profile-skills">
              {profileInfo.skills.map((skill, idx) => (
                <span key={idx} className="profile-skill-tag">
                  #{skill}
                </span>
              ))}
            </div>
          )}
        </div>
      ) : (
        <form className="profile-edit-form" onSubmit={handleSave}>
          <div className="profile-edit-header">
            <h3>Редактирование профиля</h3>
            <button
              type="button"
              className="cancel-edit-btn"
              onClick={() => setIsEditing(false)}
            >
              Отмена
            </button>
          </div>

          <div className="profile-form-grid">
            <label className="profile-field">
              <span>Имя</span>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ваше имя"
              />
            </label>

            <label className="profile-field">
              <span>Никнейм</span>
              <input
                type="text"
                value={formData.nickname}
                onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                placeholder="nickname"
              />
            </label>

            <label className="profile-field">
              <span>Статус / Профессия</span>
              <input
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="Frontend-разработчик, студент..."
              />
            </label>

            <label className="profile-field">
              <span>Город</span>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="Москва, Краснодар..."
              />
            </label>

            <label className="profile-field">
              <span>Дата рождения</span>
              <input
                type="date"
                value={formData.birthday}
                onChange={(e) => setFormData({ ...formData, birthday: e.target.value })}
              />
            </label>

            <label className="profile-field">
              <span>Telegram / Сайт</span>
              <input
                type="text"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                placeholder="@username или ссылка"
              />
            </label>
          </div>

          <label className="profile-field">
            <span>О себе</span>
            <textarea
              rows={3}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Напишите пару слов о себе..."
            />
          </label>

          <label className="profile-field">
            <span>Интересы / Навыки (через запятую)</span>
            <input
              type="text"
              value={formData.skillsText}
              onChange={(e) => setFormData({ ...formData, skillsText: e.target.value })}
              placeholder="React, Дизайн, Музыка, Спорт"
            />
          </label>

          <div className="profile-avatar-upload">
            <label className="profile-field" style={{ flex: 1 }}>
              <span>Ссылка на аватар или загрузка файла</span>
              <input
                type="text"
                value={formData.avatarUrl}
                onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
                placeholder="https://..."
              />
            </label>
            <label className="upload-file-btn">
              Загрузить фото
              <input type="file" accept="image/*" onChange={handleAvatarFile} hidden />
            </label>
          </div>

          <div className="profile-form-actions">
            <button type="submit">Сохранить профиль</button>
          </div>
        </form>
      )}
    </section>
  );
}

export default ProfileCard;
