import type { CollectionEntry } from 'astro:content';
import { getCollection } from 'astro:content';

/** YouTube playlist holding every recorded 2026 talk. */
export const PLAYLIST_2026 = 'PLP4XmS3XP1kg';

/**
 * Returns the recorded talks for one event year: keynotes first, then by the
 * optional `order` field (entries without one come last, alphabetically by id).
 */
export async function getVideos(year: number): Promise<CollectionEntry<'videos'>[]> {
	const videos = await getCollection('videos', (v) => v.data.year === year);
	return videos.sort((a, b) => {
		const ak = a.data.keynote ? 0 : 1;
		const bk = b.data.keynote ? 0 : 1;
		const ao = a.data.order ?? Number.MAX_SAFE_INTEGER;
		const bo = b.data.order ?? Number.MAX_SAFE_INTEGER;
		return ak - bk || ao - bo || a.id.localeCompare(b.id);
	});
}
