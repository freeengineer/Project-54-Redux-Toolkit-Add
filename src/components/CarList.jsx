import { useSelector, useDispatch } from "react-redux";
import { removeCar } from "../features/cars/carsSlice";

function CarList() {
  // Yapılacaklar: store'dan arabaları alın
  const cars = useSelector((state) => state.cars);
  const dispatch = useDispatch();

  const onClick = (car) => {
    // Yapılacak: Arabayı silin
    dispatch(removeCar(car));
  };

  const renderedCars = cars.map((car, i) => {
    return (
      <div key={car.id} className="panel">
        <p className="one">
          {car.name} - ${car.value}
        </p>
        <button className="button" onClick={() => onClick(car)}>
          Sil
        </button>
      </div>
    );
  });

  return (
    <div className="car-list">
      {renderedCars.length ? (
        renderedCars
      ) : (
        <div className="no-cars">Başlamak için araba ekleyin</div>
      )}
    </div>
  );
}

export default CarList;
