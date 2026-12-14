import AvatarModel from '../models/avatar.model.js';
import {
  uploadImage,
  deleteImage,
} from '../libs/storage-files.js';

export default class AvatarController {
  static async newAvatar(req, res) {
    const { id } = req.user;

    try {
      if (!req.files?.avatar) return res.status(400).json({ message: 'Avatar image is required' });
      const avatar = await uploadImage(req.files.avatar.tempFilePath);
      const avatarUrl = avatar.secure_url;
      const response = await AvatarModel.newAvatar({ id, avatarUrl });

      if (response.ok) {
        return res
          .status(200)
          .json({ message: 'User avatar successfully uploaded!' });
      }
    } catch (err) {
      return res.status(400).json({ message: 'Cannot upload user avatar' });
    }
  }

  static async deleteAvatar(req, res) {
    const { id } = req.user;

    try {
      const data = await AvatarModel.deleteAvatar({ id });

      if (data.ok) {
        const { avatar } = data.response;
        await deleteImage(avatar);

        return res
          .status(200)
          .json({ message: 'User avatar successfully deleted!' });
      }
    } catch (err) {
      return res.status(400).json({ message: 'Cannot delete user avatar!' });
    }
  }
}
