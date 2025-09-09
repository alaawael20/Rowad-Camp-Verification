import React, { useState } from "react";
import { families } from "../../mock/families";
import "./SearchForm.css";

const SearchForm = () => {
  const [identity, setIdentity] = useState("");
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    // نسمح فقط بالأرقام وبحد أقصى 9 أرقام
    const value = e.target.value.replace(/\D/g, "").slice(0, 9);
    setIdentity(value);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (identity.trim() === "") {
      setResult({ type: "empty" });
      return;
    }

    if (identity.length < 9) {
      setResult({ type: "short" });
      return;
    }

    const family = families.find((f) => f.identity === identity);

    if (family) {
      setResult({ type: "found", data: family });
    } else {
      setResult({ type: "not-found" });
    }
  };

  return (
    <div className="search-container">
      <h2 className="title">الاستعلام عن التسجيل في مخيم رواد</h2>

      <form onSubmit={handleSearch} className="form">
        <input
          type="text"
          placeholder="أدخل رقم الهوية"
          value={identity}
          onChange={handleChange}
          className="input"
          maxLength={9}
        />
        <button type="submit" className="btn">
          بحث
        </button>
      </form>

      <div className="result">
        {result?.type === "found" && (
          <div className="card">
            <p>
              <strong>الاسم:</strong> {result.data.name}
            </p>
            <p>
              <strong>رقم الهوية:</strong> {result.data.identity}
            </p>
            <p className="success-msg">أنت مسجل ضمن كشوفات مخيم رواد ✅</p>
          </div>
        )}

        {result?.type === "not-found" && (
          <p className="error-msg">
            لم يتم العثور على بيانات. للتواصل عبر الواتس أب مع إدارة المخيم:{" "}
            <a
              href="https://wa.me/970598194288"
              target="_blank"
              rel="noreferrer"
            >
              اضغط هنا
            </a>
          </p>
        )}

        {result?.type === "empty" && (
          <p className="error-msg">⚠️ الرجاء إدخال رقم الهوية أولاً</p>
        )}

        {result?.type === "short" && (
          <p className="error-msg">⚠️ يجب أن يتكون رقم الهوية من 9 أرقام</p>
        )}
      </div>
    </div>
  );
};

export default SearchForm;
