import { useEffect } from 'react';
import { useAppsStore } from '../../../infrastructure/stores/useAppStore';
import { FieldValues, UseFormSetValue } from 'react-hook-form';

interface useLanguagesAdminInterface {
  setValue: UseFormSetValue<FieldValues>;
}

const useLanguagesAdmin = ({ setValue }: useLanguagesAdminInterface) => {
  const {
    languages,
    getDataLanguages,
    userAccountManagment,
  } = useAppsStore();

  useEffect(() => {
    if (languages.length === 0) void getDataLanguages();
  }, [getDataLanguages, languages.length]);

  useEffect(() => {
    if (userAccountManagment?.language && languages.length > 0) {
      const selectedLanguage = languages.find(
        (elem) =>
          elem.id === userAccountManagment.language ||
          elem.name === userAccountManagment.language ||
          elem.abbreviation === userAccountManagment.language
      );
      if (selectedLanguage) {
        setValue('language', selectedLanguage.id);
      }
    }
  }, [
    userAccountManagment?.language,
    setValue,
    languages,
  ]);

  return {
    languages,
  };
};

export default useLanguagesAdmin;
