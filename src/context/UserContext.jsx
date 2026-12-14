import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const UserContext = createContext(null);

const DEFAULT_PROFILE = {
  nickname: "nickname",
  bio: "Расскажите немного о себе, своих проектах и увлечениях...",
  city: "",
  role: "",
  contact: "",
  birthday: "",
  skills: ["React", "JavaScript"]
};

export function UserProvider({ children }) {
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem("userName") || "Максим";
  });

  const [avatar, setAvatar] = useState(() => {
    return localStorage.getItem("avatar") || "";
  });

  const [profileInfo, setProfileInfo] = useState(() => {
    const saved = localStorage.getItem("profileInfo");
    if (saved) {
      try {
        return { ...DEFAULT_PROFILE, ...JSON.parse(saved) };
      } catch {
        return DEFAULT_PROFILE;
      }
    }
    return DEFAULT_PROFILE;
  });

  useEffect(() => {
    localStorage.setItem("userName", userName);
  }, [userName]);

  useEffect(() => {
    try {
      if (avatar) {
        localStorage.setItem("avatar", avatar);
      } else {
        localStorage.removeItem("avatar");
      }
    } catch (error) {
      console.error("Не удалось сохранить аватарку:", error);
    }
  }, [avatar]);

  useEffect(() => {
    localStorage.setItem("profileInfo", JSON.stringify(profileInfo));
  }, [profileInfo]);

  return (
    <UserContext.Provider
      value={{
        userName,
        setUserName,
        avatar,
        setAvatar,
        profileInfo,
        setProfileInfo
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);

  if (context === null) {
    throw new Error("useUser должен использоваться внутри UserProvider");
  }

  return context;
}
