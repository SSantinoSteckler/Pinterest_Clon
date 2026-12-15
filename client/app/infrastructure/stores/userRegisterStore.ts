import {
  fetchCountriesAdapter,
  fetchGendersAdapter,
  fetchLanguagesAdapter,
  postEmailUserAdapter,
  postLogOutUserAdapter,
  postLoginUserAdapter,
  postRegisterUserAdapter,
} from '../adapters/UserAdapter';
import { StateCreator } from 'zustand';

import {
  Country,
  Gender,
  Language,
  UserEmail,
  UserLogin,
} from '../../domain/types';

export interface UserRegisterStoreInterface {
  genders: Gender[];
  countries: Country[];
  languages: Language[];
  email: string;
  password: string;
  birthdate: string;
  country: string;
  lang: string;
  gender: string;
  username: string;
  avatarLetter: string;
  avatarBackgroundColor: string;
  avatarTextColor: string;
  account_type: string;

  getDataGender: () => Promise<void>;
  getDataCountries: () => Promise<void>;
  getDataLanguages: () => Promise<void>;
  updateStateRegisterUser: (
    key: keyof UserRegisterStoreInterface,
    value: string
  ) => void;

  postDataEmailUser: (data: UserEmail) => Promise<void>;
  postDataRegisterUser: (data: FormData) => Promise<void>;
  postDataLoginUser: (data: UserLogin) => Promise<void>;
  postDataLogOut: () => Promise<void>;
}

export const createUserRegisterStore: StateCreator<
  UserRegisterStoreInterface
> = (set) => ({
  email: '',
  password: '',
  birthdate: '',
  country: '',
  lang: '',
  gender: '',
  username: '',
  avatarLetter: '',
  avatarBackgroundColor: '',
  avatarTextColor: '',
  account_type: '',
  genders: [],
  countries: [],
  languages: [],

  getDataGender: async () => {
    const response = await fetchGendersAdapter();
    set({ genders: response });
  },
  getDataCountries: async () => {
    const response = await fetchCountriesAdapter();
    set({ countries: response });
  },
  getDataLanguages: async () => {
    const response = await fetchLanguagesAdapter();
    set({ languages: response });
  },
  updateStateRegisterUser: (key: string, value: string) => {
    set((state) => ({
      ...state,
      [key]: value,
    }));
  },
  postDataEmailUser: async (data: UserEmail) => {
    await postEmailUserAdapter(data);
  },
  postDataRegisterUser: async (data: FormData) => {
    await postRegisterUserAdapter(data);
  },

  postDataLoginUser: async (data: UserLogin) => {
    await postLoginUserAdapter(data);
  },

  postDataLogOut: async () => {
    await postLogOutUserAdapter();
    window.location.reload();
  },
});
