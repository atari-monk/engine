export interface Stroked {
  lineWidth: number;
  color: string;
}

export interface Filled {
  color: string;
}

export interface Style {
  filled?: Filled;
  stroked?: Stroked;
}
