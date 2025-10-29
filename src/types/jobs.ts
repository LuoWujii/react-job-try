export interface Company {
  name: string | undefined;
  description: string | undefined;
  contactEmail: string | undefined;
  contactPhone: string | undefined;
}

export interface Job {
  id?: string | undefined;
  title: string | undefined;
  type: string | undefined;
  description: string | undefined;
  location: string | undefined;
  salary: string | undefined;
  company: Company;
}

export interface JobsData {
  jobs: Job[];
}
