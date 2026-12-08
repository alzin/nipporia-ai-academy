import { In, Repository } from 'typeorm';
import { ProfileEntity } from '../entities/Profile.entity';
import { IAuthor } from '../../../domain/entities/Comment';

const fallbackAuthor = (userId: string): IAuthor => ({ userId, name: 'メンバー', email: '', avatar: '' });

const toAuthor = (userId: string, profile?: ProfileEntity | null): IAuthor => ({
  userId,
  name: profile?.name || 'メンバー',
  email: '',
  avatar: profile?.avatarUrl || '',
});

/** One author: a single profile lookup (the users row was read before but never used). */
export async function loadAuthor(profiles: Repository<ProfileEntity>, userId: string): Promise<IAuthor> {
  try {
    return toAuthor(userId, await profiles.findOne({ where: { userId } }));
  } catch (error) {
    console.error('Error fetching author info:', error);
    return fallbackAuthor(userId);
  }
}

/**
 * Authors for a whole page of items in one query. Loading them one by one took two queries per
 * item (40 for a page of 20 posts), and with the database a network hop away that was most of
 * the time a community page took.
 */
export async function loadAuthors(profiles: Repository<ProfileEntity>, userIds: string[]): Promise<Map<string, IAuthor>> {
  const ids = Array.from(new Set(userIds.filter(Boolean)));
  const map = new Map<string, IAuthor>();
  if (ids.length === 0) return map;
  try {
    const rows = await profiles.find({ where: { userId: In(ids) } });
    const byUser = new Map(rows.map((p) => [p.userId, p]));
    for (const id of ids) map.set(id, toAuthor(id, byUser.get(id)));
  } catch (error) {
    console.error('Error fetching author info:', error);
    for (const id of ids) map.set(id, fallbackAuthor(id));
  }
  return map;
}
