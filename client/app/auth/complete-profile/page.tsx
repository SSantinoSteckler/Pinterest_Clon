'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Country, Gender, Language } from '../../domain/types';

const api = '/pinterest-clon-api';
const genderLabels: Record<string, string> = {
  Female: 'Mujer',
  Male: 'Hombre',
  Nonbinary: 'No binario',
};

const latestBirthdate = (() => {
  const today = new Date();
  return new Date(Date.UTC(
    today.getUTCFullYear() - 13,
    today.getUTCMonth(),
    today.getUTCDate()
  )).toISOString().slice(0, 10);
})();

export default function CompleteGoogleProfile() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [genders, setGenders] = useState<Gender[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [countryId, setCountryId] = useState('');
  const [genderId, setGenderId] = useState('');
  const [langId, setLangId] = useState('');
  const [birthdate, setBirthdate] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const paths = ['/countries', '/genders', '/languages', '/settings/account-management/'];
        const responses = await Promise.all(paths.map((path) => fetch(`${api}${path}`, { credentials: 'include' })));
        if (responses.some((response) => !response.ok)) throw new Error('No pudimos cargar tus datos.');
        const [countriesData, gendersData, languagesData, accountData] = await Promise.all(
          responses.map((response) => response.json())
        );
        const account = accountData.userData;
        if (account?.birthdate && account?.gender && account?.country && account?.language) {
          window.location.replace('/');
          return;
        }

        const countryList: Country[] = countriesData.countries || [];
        const genderList: Gender[] = gendersData.genders || [];
        const languageList: Language[] = languagesData.languages || [];
        setCountries(countryList);
        setGenders(genderList);
        setLanguages(languageList);
        setCountryId(countryList.find((country) => country.name === account?.country)?.id || '');
        setGenderId(genderList.find((gender) => gender.name === account?.gender)?.id || '');
        setLangId(languageList.find((language) => language.name === account?.language)?.id || '');
        setBirthdate(account?.birthdate ? account.birthdate.slice(0, 10) : '');
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : 'No pudimos cargar tus datos.');
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const response = await fetch(`${api}/auth/google/complete-profile`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ birthdate, genderId, countryId, langId }),
      });
      if (!response.ok) throw new Error('No pudimos guardar tus datos. Revisá los campos e intentá de nuevo.');
      window.location.replace('/');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No pudimos guardar tus datos.');
      setSaving(false);
    }
  };

  const signOut = async () => {
    try {
      const response = await fetch(`${api}/auth/logout`, { method: 'POST', credentials: 'include' });
      if (!response.ok) throw new Error('No pudimos cerrar la sesión.');
      window.location.replace('/');
    } catch {
      setError('No pudimos cerrar la sesión. Intentá de nuevo.');
    }
  };

  return (
    <section className='mx-auto flex w-full max-w-md items-center px-5 py-10'>
      <div className='w-full rounded-3xl bg-white p-6 shadow-lg dark:bg-gray-900'>
        <h1 className='text-center text-2xl font-semibold text-gray-900 dark:text-white'>Completá tu perfil</h1>
        <p className='mt-2 text-center text-sm text-gray-600 dark:text-gray-300'>
          Google no comparte estos datos. Elegilos para terminar de crear tu cuenta.
        </p>
        {loading ? (
          <p className='mt-6 text-center text-gray-700 dark:text-gray-200'>Cargando...</p>
        ) : (
          <form onSubmit={save} className='mt-6 flex flex-col gap-4 text-gray-900 dark:text-white'>
            <label className='flex flex-col gap-1 text-sm'>
              Fecha de nacimiento
              <input type='date' required min='1900-01-01' max={latestBirthdate} value={birthdate}
                onChange={(event) => setBirthdate(event.target.value)}
                className='rounded-xl border border-gray-300 bg-white p-2 text-gray-900' />
            </label>
            <label className='flex flex-col gap-1 text-sm'>
              País o región
              <select required value={countryId} onChange={(event) => setCountryId(event.target.value)}
                className='rounded-xl border border-gray-300 bg-white p-2 text-gray-900'>
                <option value='' disabled>Seleccioná tu país</option>
                {countries.map((country) => <option key={country.id} value={country.id}>{country.name}</option>)}
              </select>
            </label>
            <label className='flex flex-col gap-1 text-sm'>
              Género
              <select required value={genderId} onChange={(event) => setGenderId(event.target.value)}
                className='rounded-xl border border-gray-300 bg-white p-2 text-gray-900'>
                <option value='' disabled>Seleccioná una opción</option>
                {genders.map((gender) => (
                  <option key={gender.id} value={gender.id}>
                    {genderLabels[gender.name] || gender.name}
                  </option>
                ))}
              </select>
            </label>
            <label className='flex flex-col gap-1 text-sm'>
              Idioma
              <select required value={langId} onChange={(event) => setLangId(event.target.value)}
                className='rounded-xl border border-gray-300 bg-white p-2 text-gray-900'>
                <option value='' disabled>Seleccioná tu idioma</option>
                {languages.map((language) => <option key={language.id} value={language.id}>{language.name}</option>)}
              </select>
            </label>
            {error && <p role='alert' className='text-sm text-red-600'>{error}</p>}
            <button type='submit' disabled={saving || !countries.length || !genders.length || !languages.length}
              className='rounded-full bg-redPinterestBg px-5 py-2 font-semibold text-white disabled:opacity-50'>
              {saving ? 'Guardando...' : 'Terminar registro'}
            </button>
            {error && (
              <button type='button' onClick={() => window.location.reload()} className='text-sm underline'>
                Volver a intentar
              </button>
            )}
            <button type='button' className='text-sm text-gray-600 underline dark:text-gray-300'
              onClick={() => void signOut()}>
              Cerrar sesión
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
