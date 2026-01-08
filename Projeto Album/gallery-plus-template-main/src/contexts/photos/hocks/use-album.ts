import { toast } from "sonner";
import { api } from "../../../helpers/api";
import { useQueryClient } from "@tanstack/react-query";
import type { AlbumNewFormSchema } from "../../albums/schemas";
import type { Album } from "../../albums/models/album";
import usePhotos from "./use-photos";
import usePhotoAlbums from "./use-photos-albums";

export default function useAlbum() {
  const queryClient = useQueryClient();
  const { photos } = usePhotos();
  const {managePhotoOnAlbum} = usePhotoAlbums()

  async function createAlbum(payload: AlbumNewFormSchema) {
    try {
      const { data: album } = await api.post<Album>("/albums", {
        title: payload.title,
      });

      if (payload.photosIds && payload.photosIds.length > 0) {
        await Promise.all(
          payload.photosIds.map((photoId) => {
            const photoAlbumsIds =
              photos
                .find((photo) => photo.id === photoId)
                ?.albums.map((album) => album.id) || [];

            return managePhotoOnAlbum(photoId, [...photoAlbumsIds, album.id])
          })
        );
      }

      queryClient.invalidateQueries({ queryKey: ["albums"] });
      queryClient.invalidateQueries({ queryKey: ["photos"] });
      toast.success("Álbum criado com sucesso");
    } catch (error) {
      toast.error("Erro ao criar álbum");
      throw error;
    }
  }

  return {
    createAlbum,
  };
}