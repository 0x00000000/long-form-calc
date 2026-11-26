export interface CalcMethod {

  getLines(): string[];

  resetStep(): void;

  nextStep(): void;

  lastStep(): void;

  isLastStep(): boolean;

  getProgressCurrentStep(): number;

  getProgressLastStep(): number;
};
