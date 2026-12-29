import { 
	createContext, 
	Dispatch, 
	ReactElement, 
	SetStateAction, 
	useCallback, 
	useContext, 
	useEffect, 
	useMemo, 
	useState 
} from "react";
import { useDebouncedState } from "@mantine/hooks";
import { Media, MediaFilter, MediaSortBy } from '@api/media/media.types';

export interface UseMediaContext {
	mediaList: Media[];
	mediaFilters: MediaFilter;
	selectedMedia: Media | undefined;
	setMediaFilters: Dispatch<SetStateAction<MediaFilter>>;
	setSelectedMedia: Dispatch<SetStateAction<Media | undefined>>;
	setSelectedMediaByIndex: (mediaIndex: number) => void;
	loadMediaById: (mediaId: number) => Promise<void>;
	trashMedia: (media: Media) => Promise<void>;
	untrashMedia: (media: Media) => Promise<void>;
	rotateMedia: (media: Media, newRotation: number) => Promise<Media>;
};

const defaultMediaFilters: MediaFilter = {
	sortBy: MediaSortBy.DATE
};

export const MediaContext = createContext<UseMediaContext | undefined>(undefined);

export const MediaContextProvider = ({ children }: { children: ReactElement }) => {
	const [mediaList, setMediaList] = useState<Media[]>([]);
	const [mediaFilters, setMediaFilters] = useDebouncedState<MediaFilter>({...defaultMediaFilters}, 400);
	const [selectedMedia, setSelectedMedia] = useState<Media | undefined>();

	const loadFilteredMedia = useCallback(async () => {
		const data = await window.api.MediaService.getFilteredMedia(mediaFilters);
		setMediaList(data);
	}, [mediaFilters]);

	const loadMediaById = useCallback(async (mediaId: number) => {
		const data = await window.api.MediaService.getMediaById(mediaId);
		setSelectedMedia(data);
	}, [setSelectedMedia]);

	useEffect(() => {
		loadFilteredMedia();
	}, [loadFilteredMedia]);

	const trashMedia = useCallback(async (media: Media) => {
		await window.api.MediaService.trashMedia(media);
		await loadFilteredMedia();
	}, [loadFilteredMedia]);

	const untrashMedia = useCallback(async (media: Media) => {
		await window.api.MediaService.untrashMedia(media);
		await loadFilteredMedia();
	}, [loadFilteredMedia]);

	const setSelectedMediaByIndex = useCallback(async (mediaIndex: number) => {
		if (mediaIndex > mediaList.length - 1) mediaIndex = 0;
		if (mediaIndex < 0) mediaIndex = mediaList.length - 1;
		
		setSelectedMedia(mediaList[mediaIndex]);
	}, [setSelectedMedia, mediaList]);

	const rotateMedia = useCallback(async (media: Media, newRotation: number): Promise<Media> => {
		if (newRotation >= 360) newRotation = 0;
		if (newRotation < 0) newRotation = 360;

		const rotatedMedia = {...media, rotation: newRotation};
		await window.api.MediaService.updateMedia(rotatedMedia);
		return rotatedMedia;
	}, []);

	const value: UseMediaContext = useMemo(() => ({
		mediaList,
		mediaFilters,
		selectedMedia,
		setMediaFilters,
		setSelectedMedia,
		setSelectedMediaByIndex,
		loadMediaById,
		trashMedia,
		untrashMedia,
		rotateMedia
	}),
	[
		mediaList,
		mediaFilters,
		selectedMedia,
		setMediaFilters,
		setSelectedMedia,
		setSelectedMediaByIndex,
		loadMediaById,
		trashMedia,
		untrashMedia,
		rotateMedia
	]);

	return <MediaContext.Provider value={value}>{children}</MediaContext.Provider>
};

export const useMediaContext = (): UseMediaContext => {
	const context = useContext(MediaContext);
	if (context === undefined) throw new Error('useMediaContext must be wrapped in a MediaContextProvider');
	return context;
};