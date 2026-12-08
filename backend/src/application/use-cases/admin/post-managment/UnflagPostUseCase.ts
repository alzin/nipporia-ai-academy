export class UnflagPostUseCase {
    constructor() { }

    async execute(postId: string) {
        return { message: 'Post unflagged successfully' };
    }
}