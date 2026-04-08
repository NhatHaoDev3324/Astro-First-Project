export const useCases = [
	{
		title: 'Trang tĩnh',
		description:
			'Dùng cho landing page, portfolio, trang giới thiệu công ty hoặc các trang marketing cần tốc độ cao.',
		items: ['Render HTML sẵn', 'SEO tốt', 'Ít JavaScript'],
	},
	{
		title: 'Component tái sử dụng',
		description:
			'Tách header, hero, card, section heading để các trang gọn hơn và dễ bảo trì khi dự án lớn lên.',
		items: ['Props rõ ràng', 'Dễ lắp ghép', 'Giảm lặp giao diện'],
	},
	{
		title: 'Dynamic route',
		description:
			'Dùng khi có nhiều trang cùng cấu trúc như bài viết, sản phẩm hoặc tài liệu theo slug.',
		items: ['[slug].astro', 'generateStaticPaths()', 'Dữ liệu map theo slug'],
	},
	{
		title: 'Hydration chọn lọc',
		description:
			'Chỉ bật React, Vue hoặc Svelte ở đúng chỗ cần tương tác như tìm kiếm, bộ lọc, biểu mẫu, biểu đồ.',
		items: ['client:load', 'client:visible', 'client:idle'],
	},
];

export const learningPath = [
	{
		step: 'Bước 1',
		title: 'Hiểu cấu trúc thư mục',
		description: 'Bắt đầu từ pages, layouts, components và styles.',
	},
	{
		step: 'Bước 2',
		title: 'Biết khi nào dùng Astro component',
		description: 'Ưu tiên .astro cho giao diện tĩnh và nội dung render sẵn.',
	},
	{
		step: 'Bước 3',
		title: 'Thêm framework khi thật sự cần',
		description: 'Đưa React vào cho widget tương tác thay vì biến cả site thành SPA.',
	},
	{
		step: 'Bước 4',
		title: 'Tổ chức dữ liệu và route động',
		description: 'Dùng mảng dữ liệu hoặc content collections khi site bắt đầu có nhiều nội dung.',
	},
];

export const exampleArticles = [
	{
		slug: 'astro-co-ban',
		title: 'Astro cơ bản cho người mới',
		summary: 'Hiểu pages, layouts và components trước khi đi vào phần nâng cao.',
		level: 'Mới bắt đầu',
		readTime: '5 phút',
		highlights: ['File-based routing', 'Layout dùng chung', 'Component .astro'],
	},
	{
		slug: 'islands-architecture',
		title: 'Islands Architecture hoạt động ra sao',
		summary: 'Chọn đúng phần cần hydrate để site vẫn nhanh mà vẫn có tương tác.',
		level: 'Trung bình',
		readTime: '7 phút',
		highlights: ['Hydration chọn lọc', 'client:* directives', 'Tối ưu JavaScript'],
	},
	{
		slug: 'dynamic-routing',
		title: 'Dynamic route với [slug].astro',
		summary: 'Tạo nhiều trang từ một template chung bằng dữ liệu có cấu trúc.',
		level: 'Trung bình',
		readTime: '6 phút',
		highlights: ['generateStaticPaths()', 'Map dữ liệu', 'Static build'],
	},
];

export const astroConcepts = [
	{
		name: 'File-based Routing',
		what: 'Mỗi file trong src/pages là một route tự động.',
		use: 'Tự động tạo URL dựa trên cấu trúc thư mục.',
		details: 'Hỗ trợ cả .astro, .md, .mdx và endpoint API .ts/.js.'
	},
	{
		name: 'Islands Architecture',
		what: 'Chỉ hydrate JavaScript ở những component cần tương tác.',
		use: 'Giảm thiểu dung lượng JavaScript tải xuống client.',
		details: 'Sử dụng các directive như client:load, client:visible, client:only.'
	},
	{
		name: 'Content Collections',
		what: 'Quản lý Markdown/YAML với kiểu dữ liệu an toàn (Type-safe).',
		use: 'Làm blog, tài liệu hoặc danh mục sản phẩm lớn.',
		details: 'Xác thực schema bằng Zod, tự động sinh kiểu dữ liệu TypeScript.'
	},
	{
		name: 'View Transitions',
		what: 'Hiệu ứng chuyển trang mượt mà không cần reload trang.',
		use: 'Tạo trải nghiệm như ứng dụng Single Page (SPA).',
		details: 'Duy trì trạng thái video, âm thanh hoặc vị trí cuộn khi chuyển trang.'
	},
	{
		name: 'SSR & Hybrid Render',
		what: 'Kết hợp giữa Static Site Generation và Server-Side Rendering.',
		use: 'Render trang cá nhân hóa hoặc dữ liệu thay đổi liên tục.',
		details: 'Cấu hình output: "server" hoặc "hybrid" trong astro.config.mjs.'
	},
	{
		name: 'Image Optimization',
		what: 'Tự động tối ưu hóa, nén và chuyển đổi định dạng hình ảnh.',
		use: 'Tăng tốc độ tải trang và điểm số Core Web Vitals.',
		details: 'Sử dụng component <Image /> và <Picture /> tích hợp sẵn.'
	},
];

export const advancedTopics = [
	{
		id: 'middleware',
		title: 'Middleware',
		description: 'Chặn và xử lý request trước khi render trang (như auth, redirect, headers).',
		code: 'src/middleware.ts'
	},
	{
		id: 'endpoints',
		title: 'API Endpoints',
		description: 'Tạo các API trả về JSON cho frontend hoặc webhook từ bên ngoài.',
		code: 'src/pages/api/data.json.ts'
	},
	{
		id: 'integrations',
		title: 'Astro Integrations',
		description: 'Thêm tính năng như Sitemap, Tailwind, React, Partytown chỉ bằng 1 dòng lệnh.',
		code: 'npx astro add tailwind'
	}
];

export const bestPractices = [
	{
		title: 'Ưu tiên .astro',
		advice: 'Luôn bắt đầu bằng component .astro. Chỉ dùng React/Vue khi cần logic phức tạp hoặc state.'
	},
	{
		title: 'Tận dụng HTML tĩnh',
		advice: 'Sử dụng càng ít directive client:* càng tốt để giữ trang web nhẹ nhất có thể.'
	},
	{
		title: 'Sử dụng Props mặc định',
		advice: 'Giúp components của bạn dễ đoán và dễ sử dụng lại hơn.'
	}
];

