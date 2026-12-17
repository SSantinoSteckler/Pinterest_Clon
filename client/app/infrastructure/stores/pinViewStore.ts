import {
  getPinCommentsAdapter,
  getPinViewAdapter,
  getSimilarPinsAdapter,
  postCommentCreateAdapter,
  postDeleteCommentAdapter,
  postLikeOrUnlikePinAdapter,
  postSavePinAdapter,
  postToggleLikeCommentAdapter,
} from '../adapters/PinsAdapter';
import {
  CommentsResponseInterface,
  IDataOpenBoardModal,
  PinInterface,
  PinSimilarInterface,
  PinViewInterface,
  PostCommentInterface,
} from '../../domain/types/pins-structure';
import { StateCreator } from 'zustand';
import { getUniqueItems } from '../../libs/getUniqueItems';

const pinViewRequests = new Map<string, Promise<void>>();
const similarPinRequests = new Map<string, Promise<number>>();
const pinCommentRequests = new Map<string, Promise<void>>();
let currentPinId = '';
let currentSimilarPinId = '';

export interface PinViewStoreInterface {
  pinData: PinViewInterface;
  pinLikeStatusById: Record<string, boolean>;
  loadPinLikeStatus: (id: string) => Promise<void>;
  getPinView: (id: string) => Promise<void>;
  postLikeOrUnlike: (id: string) => Promise<void>;
  postCreateComment: (
    data: PostCommentInterface,
    uuid: string
  ) => Promise<void>;
  getPinComments: (id: string, page: number, limit: number) => Promise<void>;
  commentsState: CommentsResponseInterface;
  resetComments: () => void;
  updateFrontComment: (comment: any) => void;
  postToggleLikeComment: (id: string) => Promise<void>;
  similarPins: PinSimilarInterface[];
  getSimilarPins: (id: string, page: number, limit: number) => Promise<number>;
  dataOpenBoardModal: IDataOpenBoardModal;
  updateDataOpenBoardModal: (pinId: string, pinBody?: string) => void;
  postSavePin: (data: string) => Promise<void>;
  postDeleteComment: (id: string) => Promise<void>;
  updateStateCommentsThenDelete: (commentsUpdatedThenDelete: any) => void;
}

export const createPinViewStore: StateCreator<PinViewStoreInterface> = (
  set,
  get
) => ({
  dataOpenBoardModal: {
    pinId: '',
    pinBody: '',
  },

  pinData: {
    id: '',
    user_id: '',
    title: '',
    description: '',
    topics: [],
    body: '',
    alt_text: '',
    likes: '',
    already_liked: false,
    name: '',
    surname: '',
    comments: '',
    username: '',
    avatar_background: '',
    avatar_letter_color: '',
    avatar_letter: '',
    verified: false,
    its_you: false,
    follows_you: false,
    following: false,
    followers: '',
    saved_in_profile: false,
  },
  pinLikeStatusById: {},
  loadPinLikeStatus: async (id: string) => {
    if (get().pinLikeStatusById[id] !== undefined) return;
    const pin = await getPinViewAdapter(id);
    const alreadyLiked = pin?.already_liked;
    if (alreadyLiked !== undefined && get().pinLikeStatusById[id] === undefined) {
      set((state) => ({
        pinLikeStatusById: { ...state.pinLikeStatusById, [id]: alreadyLiked },
      }));
    }
  },

  commentsState: {
    comments: [
      {
        id: '',
        content: '',
        created_at: '',
        likes_count: '',
        already_liked: false,
        its_yours: false,
        username: '',
        avatar: undefined,
        avatar_letter: '',
        avatar_letter_color: '#000000',
        avatar_background: '#FFFFFF',
        user_id: '',
      },
    ],
  },

  similarPins: [],

  getPinView: async (id: string) => {
    currentPinId = id;
    const pending = pinViewRequests.get(id);
    if (pending) return pending;
    const request = (async () => {
      const response = await getPinViewAdapter(id);
      if (response && currentPinId === id) {
        set((state) => ({
          pinData: response,
          pinLikeStatusById: response.already_liked === undefined
            ? state.pinLikeStatusById
            : { ...state.pinLikeStatusById, [id]: response.already_liked },
        }));
      }
    })().finally(() => { pinViewRequests.delete(id); });
    pinViewRequests.set(id, request);
    return request;
  },

  postLikeOrUnlike: async (id: string) => {
    const previousLiked = get().pinLikeStatusById[id] ??
      (get().pinData.id === id ? Boolean(get().pinData.already_liked) : false);
    const nextLiked = !previousLiked;
    set((state) => ({
      pinLikeStatusById: { ...state.pinLikeStatusById, [id]: nextLiked },
      pinData: state.pinData.id === id
        ? {
            ...state.pinData,
            already_liked: nextLiked,
            likes: String(Math.max(0, Number(state.pinData.likes) + (nextLiked ? 1 : -1))),
          }
        : state.pinData,
    }));

    try {
      const response = await postLikeOrUnlikePinAdapter(id);
      if (!response) throw new Error('No se pudo actualizar el me gusta del pin');
      if (typeof response?.already_liked === 'boolean' && response.already_liked !== nextLiked) {
        const serverLiked = response.already_liked;
        set((state) => ({
          pinLikeStatusById: { ...state.pinLikeStatusById, [id]: serverLiked },
          pinData: state.pinData.id === id
            ? {
                ...state.pinData,
                already_liked: serverLiked,
                likes: String(Math.max(0, Number(state.pinData.likes) + (serverLiked ? 1 : -1))),
              }
            : state.pinData,
        }));
      }
    } catch (error) {
      set((state) => ({
        pinLikeStatusById: { ...state.pinLikeStatusById, [id]: previousLiked },
        pinData: state.pinData.id === id
          ? {
              ...state.pinData,
              already_liked: previousLiked,
              likes: String(Math.max(0, Number(state.pinData.likes) + (previousLiked ? 1 : -1))),
            }
          : state.pinData,
      }));
      throw error;
    }
  },

  postCreateComment: async (data: PostCommentInterface, uuid: string) => {
    const response = await postCommentCreateAdapter(data);

    const updatedComments = get().commentsState.comments.map((comment) =>
      comment.id === uuid ? { ...comment, id: response.comment.id } : comment
    );

    set((state) => ({
      commentsState: {
        ...state.commentsState,
        comments: updatedComments,
      },
    }));
  },
  getPinComments: async (id: string, page: number, limit: number) => {
    const key = `${id}:${page}:${limit}`;
    const pending = pinCommentRequests.get(key);
    if (pending) return pending;
    const request = (async () => {
      const response = await getPinCommentsAdapter(id, page, limit);
      if (currentPinId !== id) return;

      if (response && response.comments.length > 0) {
        set((state) => {
          const existingCommentIds = new Set(
            state.commentsState.comments.map((c) => c.id)
          );

          const newComments = response.comments.filter(
            (comment) => !existingCommentIds.has(comment.id)
          );

          return {
            commentsState: {
              ...state.commentsState,
              comments: [...state.commentsState.comments, ...newComments],
            },
          };
        });
      }
    })().finally(() => {
      pinCommentRequests.delete(key);
    });
    pinCommentRequests.set(key, request);
    return request;
  },

  resetComments: () => {
    set({
      commentsState: {
        comments: [],
      },
    });
  },

  updateFrontComment: (comment: any) => {
    set((state) => ({
      commentsState: {
        ...state.commentsState,
        comments: [comment, ...state.commentsState.comments],
      },
    }));
  },

  updateStateCommentsThenDelete: (commentsUpdatedThenDelete: any) => {
    set((state) => ({
      commentsState: {
        ...state.commentsState,
        comments: commentsUpdatedThenDelete,
      },
    }));
  },

  postToggleLikeComment: async (id: string) => {
    const comments = get().commentsState.comments;

    const updatedComments = comments.map((comment) => {
      if (comment.id === id) {
        const alreadyLiked = comment.already_liked;
        const likesCount = Number(comment.likes_count);

        return {
          ...comment,
          already_liked: !alreadyLiked,
          likes_count: (alreadyLiked
            ? likesCount - 1
            : likesCount + 1
          ).toString(),
        };
      }
      return comment;
    });

    set((state) => ({
      commentsState: {
        ...state.commentsState,
        comments: updatedComments,
      },
    }));

    await postToggleLikeCommentAdapter(id);
  },

  getSimilarPins: async (id: string, page: number, limit: number) => {
    const key = `${id}:${page}`;
    if (page === 1 && currentSimilarPinId !== id) {
      currentSimilarPinId = id;
      set({ similarPins: [] });
    }
    const pending = similarPinRequests.get(key);
    if (pending) return pending;
    const request = (async () => {
      const response = await getSimilarPinsAdapter(id, page, limit);
      if (response && currentSimilarPinId === id) {
        const existingPins = page === 1 ? [] : get().similarPins;
        const newPins = getUniqueItems(response, existingPins, 'pin_id');
        set({ similarPins: [...existingPins, ...newPins] });
        return response.length;
      }
      return 0;
    })().finally(() => { similarPinRequests.delete(key); });
    similarPinRequests.set(key, request);
    return request;
  },

  updateDataOpenBoardModal: (pinId: string, pinBody?: string) => {
    set((state) => ({
      dataOpenBoardModal: {
        ...state.dataOpenBoardModal,
        pinBody: pinBody,
        pinId: pinId,
      },
    }));
  },

  postSavePin: async (data: string) => {
    await postSavePinAdapter(data);
  },

  postDeleteComment: async (id: string) => {
    await postDeleteCommentAdapter(id);
  },
});
