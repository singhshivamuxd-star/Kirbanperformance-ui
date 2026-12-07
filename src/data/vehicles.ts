export interface VehicleMake {
  make: string;
  models: {
    name: string;
    years: number[];
  }[];
}

export const VEHICLE_DATA: VehicleMake[] = [
  {
    make: 'Buick',
    models: [
      { name: 'Grand National', years: [1982, 1984, 1985, 1986, 1987] },
      { name: 'GNX', years: [1987] },
      { name: 'Regal', years: [1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987] },
      { name: 'Turbo T', years: [1987] },
      { name: 'T-Type', years: [1983, 1984, 1985, 1986] },
    ],
  },
  {
    make: 'Chevrolet',
    models: [
      { name: 'Monte Carlo SS', years: [1983, 1984, 1985, 1986, 1987, 1988] },
      { name: 'El Camino', years: [1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987] },
      { name: 'Malibu', years: [1978, 1979, 1980, 1981, 1982, 1983] },
    ],
  },
  {
    make: 'Ford',
    models: [
      { name: 'Mustang GT', years: [1987, 1988, 1989, 1990, 1991, 1992, 1993] },
      { name: 'Mustang SVO', years: [1984, 1985, 1986] },
    ],
  },
  {
    make: 'Oldsmobile',
    models: [
      { name: 'Cutlass Supreme', years: [1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988] },
      { name: '442', years: [1985, 1986, 1987] },
    ],
  },
  {
    make: 'Pontiac',
    models: [
      { name: 'Grand Prix', years: [1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987] },
      { name: 'Turbo Trans Am', years: [1989] },
    ],
  },
];
