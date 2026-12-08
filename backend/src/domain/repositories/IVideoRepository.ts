import { Video } from '../entities/Video';

export interface IVideoRepository {
  create(video: Video): Promise<Video>;
  findFirst(): Promise<Video | null>;
  update(video: Video): Promise<Video>;
  delete(): Promise<boolean>;
  exists(): Promise<boolean>;
}
