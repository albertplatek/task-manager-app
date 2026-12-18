export const priorities = [
    "Low",
    "Medium",
    "High"
] as const;

export const cathegories = [
    "Home",
    "Job",
    "Studying",
    "Other"
] as const;

export type TPriority = typeof priorities[number];

export type TCathegory = typeof cathegories[number];

export type TTask = {
    name: string;
    priority: TPriority;
    cathegory: TCathegory;
    done: boolean;
};
