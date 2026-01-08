import Container from "../components/container"
import AlbumsFilter from "../contexts/albums/components/albums-filter"
import useAlbums from "../contexts/albums/hooks/use_albums"
import PhotoList from "../contexts/photos/components/photos-list"
import usePhotos from "../contexts/photos/hocks/use-photos";

export default function PageHome(){

    const {albums,isLoadingAlbums} = useAlbums();
    const { photos,isLoadingPhotos }= usePhotos();

    return(
    <Container>

        <AlbumsFilter 
        albums={albums} 
        loading ={isLoadingAlbums}
        className="mb-9"
        />
        
        <PhotoList 
        photos={photos}
        loading={isLoadingPhotos}
        />
    </Container>
    )
}