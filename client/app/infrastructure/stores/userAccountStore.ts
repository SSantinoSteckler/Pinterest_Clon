import {
  deleteAvatarAdapter,
  deleteUserAccountAdapter,
  fetchProfileVisibilityAdapter,
  fetchUserAccountManagementAdapter,
  fetchUserLoggedAdapter,
  fetchUserSettingsEditProfileAdapter,
  patchAccountManagementPasswordAdapter,
  patchAvatarAdapter,
  patchProfileVisibilityPrivateAdapter,
  patchProfileVisibilityTypeAdapter,
  putUserAccountManagementAdapter,
  putUserSettingsEditProfileAdapter,
} from '../adapters/UserAdapter';
import {
  UserDataAccountEdit,
  UserPublicData,
  UserSettingsEditProfile,
  UserPutAccountManagement,
  UserProfileVisibility,
  UserPatchPasswordAccountManagement,
  UserPatchAvatar,
} from '../../domain/types';
import { StateCreator } from 'zustand';
import { TLang } from '../../global-interfaces/global-interfaces';

let userSessionRequest: Promise<void> | null = null;

export interface UserAccountInterface {
  getUserAccountManagement: () => Promise<void>;
  userAccountManagment: UserDataAccountEdit | null;
  getDataUserLogged: () => Promise<void>;
  isAuth: boolean;
  hasCheckedAuth: boolean;
  userPublicData: UserPublicData | null;
  updateValuesUserAccountManagment: (
    value: string,
    key: keyof UserDataAccountEdit
  ) => void;
  updateValuesUserSettingsEditProfile: (
    value: string,
    key: keyof UserSettingsEditProfile
  ) => void;
  putUserSettingsEditProfile: (data: UserSettingsEditProfile) => Promise<void>;
  deleteUserAccount: () => void;
  getUserSettingsEditProfile: () => Promise<void>;
  userSettingsEditProfile: UserSettingsEditProfile | null;
  putUserAccountManagement: (data: UserPutAccountManagement) => Promise<void>;
  userProfileVisibility: UserProfileVisibility | null;
  getProfileVisibility: () => Promise<void>;
  patchProfileTypeVisibility: (data: UserProfileVisibility) => Promise<void>;
  patchProfilePrivateVisibility: (data: UserProfileVisibility) => Promise<void>;
  updateCheckedPrivacyOrPublic: (value: boolean) => void;
  patchPasswordAccountManagement: (
    data: UserPatchPasswordAccountManagement
  ) => Promise<void>;
  patchAvatar: (data: UserPatchAvatar) => Promise<void>;
  deleteAvatar: () => void;
  userLang: TLang;
}

export const createUserAccountStore: StateCreator<UserAccountInterface> = (
  set,
  get
) => ({
  isAuth: false,
  hasCheckedAuth: false,
  userLang: 'en',

  userPublicData: {
    avatar_background: '',
    avatar_letter: '',
    avatar_letter_color: '',
    email_address: '',
    username: '',
    name: '',
    surname: '',
    avatar: null,
    lang: '',
  },

  userSettingsEditProfile: {
    avatar_background: '',
    avatar_letter_color: '',
    avatar_letter: '',
    name: '',
    surname: '',
    website: '',
    about_you: '',
    username: '',
  },

  userAccountManagment: {
    email_address: '',
    has_password: true,
    birthdate: '',
    country: '',
    account_type: 'Personal',
    language: '',
    gender: 'Nonbinary',
  },

  userProfileVisibility: {
    account_type: '',
    private_account: false,
  },

  getDataUserLogged: async () => {
    if (userSessionRequest) return userSessionRequest;
    userSessionRequest = (async () => {
      const response = await fetchUserLoggedAdapter();
      if (response) {
        set({
          isAuth: true,
          userPublicData: response,
          userLang: response.lang === 'es' || response.lang === 'pt' ? response.lang : 'en',
        });
      } else {
        set({ isAuth: false, userPublicData: null });
      }
    })().finally(() => {
      set({ hasCheckedAuth: true });
      userSessionRequest = null;
    });
    return userSessionRequest;
  },
  getUserAccountManagement: async () => {
    const response = await fetchUserAccountManagementAdapter();

    set({
      userAccountManagment: response,
    });
  },
  putUserAccountManagement: async (data: UserPutAccountManagement) => {
    await putUserAccountManagementAdapter(data);
    window.location.reload();
  },

  updateValuesUserAccountManagment: (
    value: string,
    key: keyof UserDataAccountEdit
  ) => {
    set((state) => ({
      userAccountManagment: {
        ...state.userAccountManagment!,
        [key]: value,
      },
    }));
  },
  updateValuesUserSettingsEditProfile: (
    value: string,
    key: keyof UserSettingsEditProfile
  ) => {
    set((state) => ({
      userSettingsEditProfile: {
        ...state.userSettingsEditProfile!,
        [key]: value,
      },
    }));
  },

  putUserSettingsEditProfile: async (data: UserSettingsEditProfile) => {
    await putUserSettingsEditProfileAdapter(data);
    window.location.reload();
  },

  getUserSettingsEditProfile: async () => {
    const response = await fetchUserSettingsEditProfileAdapter();
    console.log(response);
    if (response) {
      set({
        userSettingsEditProfile: response,
      });
    }
  },

  getProfileVisibility: async () => {
    const response = await fetchProfileVisibilityAdapter();
    if (response) {
      set({
        userProfileVisibility: response,
      });
    }
  },

  patchAvatar: async (data: UserPatchAvatar) => {
    await patchAvatarAdapter(data);
    window.location.reload();
  },

  patchProfileTypeVisibility: async (data: UserProfileVisibility) => {
    await patchProfileVisibilityTypeAdapter(data);
    window.location.reload();
  },

  patchProfilePrivateVisibility: async (data: UserProfileVisibility) => {
    await patchProfileVisibilityPrivateAdapter(data);
  },

  patchPasswordAccountManagement: async (
    data: UserPatchPasswordAccountManagement
  ) => {
    await patchAccountManagementPasswordAdapter(data);
  },

  updateCheckedPrivacyOrPublic: (value: boolean) => {
    set((state) => ({
      userProfileVisibility: {
        ...state.userProfileVisibility,
        private_account: value,
      },
    }));
  },

  deleteAvatar: async () => {
    await deleteAvatarAdapter();
  },

  deleteUserAccount: async () => {
    await deleteUserAccountAdapter();
  },
});
