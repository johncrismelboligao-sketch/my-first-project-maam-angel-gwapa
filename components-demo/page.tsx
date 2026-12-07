import LikeButton from './like-button';

export default function Page() {
    console.log('Rendering server component');
    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-4">Server vs Client Components</h1>
            <div className="mt-4">
                <LikeButton />
            </div>
        </main>
    );
}