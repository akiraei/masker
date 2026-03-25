// eslint-disable-next-line @typescript-eslint/no-unused-vars
const BASE_API_URL = import.meta.env.VITE_BASE_API_URL;
const PYTHON_API_URL = import.meta.env.VITE_PYTHON_API_URL;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const pdf2img = async (file: File): Promise<any> => {
	const formData = new FormData();
	formData.append('file', file);

	const res = await fetch(`${PYTHON_API_URL}/pdf-to-long-image`, {
		method: 'POST',
		body: formData
	});
	if (!res.ok) {
		throw new Error('Failed to convert PDF to image');
	}
	return await res.blob();
};

export const askOcrToGoogleVisionApi = async (imageBase64: string) => {
	const url = `${BASE_API_URL}/ocr`;

	const body = {
		imageBase64
	};

	const response = await fetch(url, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body)
	});

	if (!response.ok) {
		throw new Error(`${response.statusText}`);
	}

	return response.json();
};

export const askToOpenAI = async ({
	preference,
	resume
}: {
	preference: string;
	resume: string;
}) => {
	const url = `${BASE_API_URL}/openai`;

	const body = {
		preference,
		resume
	};

	const response = await fetch(url, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body)
	});

	if (!response.ok) {
		throw new Error(`${response.statusText}`);
	}

	return response.json();
};

export const login = async (email: string, password: string) => {
	const url = `${BASE_API_URL}/login`;

	const body = {
		email,
		password
	};

	const response = await fetch(url, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
		credentials: 'include'
	});

	if (!response.ok) {
		throw new Error(`${response.statusText}`);
	}

	return true;
};

export const checkToken = async () => {
	try {
		const res = await fetch(`${BASE_API_URL}/check-token`, {
			method: 'GET',
			credentials: 'include' // 필수
		});
		if (res.ok) {
			return true;
		}
	} catch (error) {
		console.error('Token check failed:', error);
		return false;
	}
};
