import { useState } from "react";
import { useDispatch } from "react-redux";
import { addCar } from "../features/cars/carsSlice";

function CarForm() {
  const [name, setName] = useState("");
  const [value, setValue] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();

    // Yapılacaklar: Arabayı store'a kaydet
    dispatch(
      addCar({
        id: crypto.randomUUID(),
        name,
        value: parseInt(value),
      })
    );
    setName("");
    setValue("");
  };

  return (
    <div className="car-form">
      <p className="logo">Galeriden</p>
      <h4 className="subtitle ">Araba Ekle</h4>
      <form className="car-form-panel" onSubmit={handleSubmit}>
        <div className="field">
          <label className="label">Marka</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required="true"
          />
        </div>
        <div className="field">
          <label className="label">Fiyat</label>
          <input
            className="input"
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required="true"
            min={0}
          />
        </div>
        <div className="field">
          <button className="button is-link">Gönder</button>
        </div>
      </form>
    </div>
  );
}

export default CarForm;
