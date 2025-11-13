import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Add token to requests automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('jwt_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// How the backend api response is structured
export interface ApiResponse<T> {
  message: string;
  data: T;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  cvData?: CVData;
}

export interface CVData {
  personalInfo: {
    name: string;
    title: string;
    CVemail: string;
    phone: string;
    location?: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
  summary: string;
  education: EducationItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  skills: SkillCategory[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  fromDate: string;
  toDate?: string;
  gpa?: string;
  description?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description?: string;
  techStack?: string;
  link?: string;
}

export interface ExperienceItem {
  id: string;
  name: string;
  description?: string;
  skills?: string[];
  link?: string;
  company?: string;
  role?: string;
  fromDate?: string;
  toDate?: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: string;
}

// AUTH endpoints
export const authAPI = {
  // REGISTER USER //
  register: async (email: string, password: string, name?: string) => {
    const response = await api.post<ApiResponse<{id:string, email: string; cvData: any; settings: any }>>
    ('/user/register', {
      email,
      password,
      name,
    });
    return response.data.data; //{id, email, cvData, settings}}
  },
  // LOG IN //
  login: async (email: string, password: string) => {
    const response = await api.post<ApiResponse<{ id: string; token: string }>>
    ('/auth/login', {
      email,
      password,
    });
    return response.data.data; // { id, token }
  },
};

// USER endpoints
export const userAPI = {
  //GET ME //
  getMe: async () => {
    const response = await api.get<ApiResponse<User>>('/user/me');
    return response.data.data; // current user
  },
  // UPDATE ME //
  updateMe: async (data: Partial<User>) => {
    const response = await api.put<ApiResponse<User>>('/user/me', data);
    return response.data.data; //updated user
  },
};
