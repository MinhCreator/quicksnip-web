type Flavor<T, F extends string> = T & { __flavor?: F };

type Kilometers = Flavor<number, "km">;
type Miles = Flavor<number, "mi">;

function toKm(miles: Miles): Kilometers {
  return (miles * 1.609) as Kilometers;
}

const dist: Kilometers = 100 as Kilometers;
// const bad: Miles = dist; // Error
