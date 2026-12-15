import { getUserAccountManagementCase } from '../../application/use-cases/user-edit/getUserAccountManagement';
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
import { getUserLoggedCase } from '../../application/use-cases/user-edit/getUserLogged';
import { putUserSettingsEditProfileCase } from '../../application/use-cases/user-edit/putUserSettingEditProfile';
import { deleteUserAccountCase } from '../../application/use-cases/user-edit/deleteUserAccount';
import { getUserSettingsEditProfileCase } from '../../application/use-cases/user-edit/getUserSettingsEditProfile';
import { putUserAccountManagementCase } from '../../application/use-cases/user-edit/putUserAccountManagement.';
import { getProfileVisibilityCase } from '../../application/use-cases/user-edit/getProfileVisibility';
import { patchProfileVisibilityPrivateCase } from '../../application/use-cases/user-edit/patchProfileVisibilityPrivate';
import { patchProfileVisibilityTypeCase } from '../../application/use-cases/user-edit/patchProfileVisibilityType';
import { patchAccountManagementCase } from '../../application/use-cases/user-edit/patchAccountManagementPassword';
import { patchAvatarCase } from '../../application/use-cases/user-edit/patchAvatar';
import { deleteAvatarCase } from '../../application/use-cases/user-edit/deleteAvatar';
import { TLang } from '../../global-interfaces/global-interfaces';

let userSessionRequest: Promise<void> | null = null;

export interface UserAccountInterface {
  getUserAccountManagement: () => Promise<void>;
  userAccountManagment: UserDataAccountEdit | null;
  getDataUserLogged: () => Promise<void>;
  isAuth: boolean;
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
      const response = await getUserLoggedCase();
      if (response) {
        set({
          isAuth: true,
          userPublicData: response,
          userLang: response.lang,
        });
      } else {
        set({ isAuth: false, userPublicData: null });
      }
    })().finally(() => { userSessionRequest = null; });
    return userSessionRequest;
  },
  getUserAccountManagement: async () => {
    const response = await getUserAccountManagementCase();

    set({
      userAccountManagment: response,
    });
  },
  putUserAccountManagement: async (data: UserPutAccountManagement) => {
    await putUserAccountManagementCase(data);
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
    console.log(data);
    await putUserSettingsEditProfileCase(data);
  },

  getUserSettingsEditProfile: async () => {
    const response = await getUserSettingsEditProfileCase();
    console.log(response);
    if (response) {
      set({
        userSettingsEditProfile: response,
      });
    }
  },

  getProfileVisibility: async () => {
    const response = await getProfileVisibilityCase();
    if (response) {
      set({
        userProfileVisibility: response,
      });
    }
  },

  patchAvatar: async (data: UserPatchAvatar) => {
    await patchAvatarCase(data);
  },

  patchProfileTypeVisibility: async (data: UserProfileVisibility) => {
    await patchProfileVisibilityTypeCase(data);
  },

  patchProfilePrivateVisibility: async (data: UserProfileVisibility) => {
    await patchProfileVisibilityPrivateCase(data);
  },

  patchPasswordAccountManagement: async (
    data: UserPatchPasswordAccountManagement
  ) => {
    await patchAccountManagementCase(data);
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
    await deleteAvatarCase();
  },

  deleteUserAccount: async () => {
    await deleteUserAccountCase();
  },
});
