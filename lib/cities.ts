// Southeast Nigeria cities with coordinates
export interface City {
  name: string;
  lat: number;
  lng: number;
  state: string;
}

export const cities: City[] = [
  {
    name: 'Aba',
    lat: 5.107,
    lng: 7.367,
    state: 'Abia',
  },
  {
    name: 'Umuahia',
    lat: 5.525,
    lng: 7.497,
    state: 'Abia',
  },
  {
    name: 'Owerri',
    lat: 5.485,
    lng: 7.035,
    state: 'Imo',
  },
  {
    name: 'Enugu',
    lat: 6.441,
    lng: 7.527,
    state: 'Enugu',
  },
  {
    name: 'Onitsha',
    lat: 6.165,
    lng: 6.787,
    state: 'Anambra',
  },
  {
    name: 'Awka',
    lat: 6.216,
    lng: 7.073,
    state: 'Anambra',
  },
  {
    name: 'Abakaliki',
    lat: 6.325,
    lng: 8.115,
    state: 'Ebonyi',
  },
];

// Center of SE Nigeria for map initial view
export const SE_NIGERIA_CENTER = {
  lat: 6.0,
  lng: 7.5,
};

export const SE_NIGERIA_ZOOM = 9;
