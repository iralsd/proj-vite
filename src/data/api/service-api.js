const API_KEY = 'F6H5n6VLGOb5c09lfc4g5u9UO3OcSCEK1c9eHP5d';

export async function fetchServicees() {
    const response = await fetch(
        `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&count=100`
    );
    if (!response.ok) throw new Error('Ошибка загрузки');
    return response.json();
}