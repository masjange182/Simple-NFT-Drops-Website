
# Simple NFT Drops Website 🎨

A modern, responsive web application for NFT drops and claims, built with React, TypeScript, and Vite. This project features a clean UI for users to login, browse NFT collections, and claim NFTs through various methods including free claims, code redemption, and purchase options.

*Original design created with Figma AI - [View Figma Design](https://www.figma.com/design/uUD1F1YdhF3UcCx6CUuY7t/Simple-NFT-Drops-Website)*

## ✨ Features

- **User Authentication**: Simple email-based login system
- **NFT Gallery**: Browse available NFT collections with detailed information
- **Multiple Claim Methods**:
  - 🎁 **Free Claims**: Limited-time free NFTs for new users
  - 🔑 **Code Redemption**: Claim exclusive NFTs with special codes
  - 💳 **Purchase**: Buy premium NFTs with payment integration
- **User Profile**: View claimed NFTs and account information
- **Responsive Design**: Optimized for desktop and mobile devices
- **Modern UI Components**: Built with Radix UI and Tailwind CSS

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Theme Support**: next-themes for dark/light mode

## 📦 Dependencies

### Core Dependencies
- React 18.3.1 & React DOM
- TypeScript support
- Tailwind CSS for styling

### UI Components
- @radix-ui/* - Comprehensive UI component primitives
- Lucide React - Modern icon library
- class-variance-authority - Component variant management
- clsx & tailwind-merge - Utility class management

### Additional Features
- react-hook-form - Form handling
- sonner - Toast notifications
- embla-carousel-react - Image carousels
- recharts - Data visualization

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd "Simple NFT Drops Website"
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start the development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
Navigate to `http://localhost:5173` to view the application

### Build for Production

```bash
npm run build
# or
yarn build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── ui/              # Reusable UI components (Radix UI)
│   ├── figma/           # Figma-generated components
│   ├── ClaimNFTPage.tsx # Main NFT claiming interface
│   ├── LoginPage.tsx    # User authentication
│   ├── NFTDetailPage.tsx# Individual NFT details
│   └── ProfileModal.tsx # User profile and claimed NFTs
├── styles/              # Global CSS styles
├── assets/             # Static assets (images, etc.)
├── guidelines/         # Project guidelines and documentation
├── App.tsx            # Main application component
└── main.tsx          # Application entry point
```

## 🎮 Usage

1. **Login**: Enter your email and name to access the platform
2. **Browse NFTs**: View available NFT drops on the main page
3. **Claim NFTs**: Choose from three claim methods:
   - Click "Claim Free NFT" for complimentary drops
   - Enter a special code for exclusive NFTs
   - Purchase premium NFTs (payment integration required)
4. **View Profile**: Click your profile to see claimed NFTs and account details

## 🎨 Design System

This project uses a modern design system built on:
- **Radix UI**: Accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Custom Components**: Consistent design language throughout the app
- **Dark/Light Theme**: Automatic theme switching support

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint (if configured)

### Adding New Components

1. Create component in appropriate directory under `src/components/`
2. Follow the existing patterns for TypeScript interfaces
3. Use the established UI components from `src/components/ui/`
4. Ensure responsive design with Tailwind CSS classes

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Design generated with Figma AI
- UI components based on Radix UI
- Icons provided by Lucide React
- Built with modern React and TypeScript best practices

---

**Made with ❤️ for the NFT community**  