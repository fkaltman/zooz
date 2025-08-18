# 🦁 Zooz 🐼
[zooz.surge.sh](https://zooz.surge.sh)<br>
## A zoo discovery app for the traveling animal lover

A modern, responsive React application that helps you discover zoos and wildlife attractions in any location. Built with clean design principles and intuitive user experience.

![React](https://img.shields.io/badge/React-16.10.2-blue.svg)
![Axios](https://img.shields.io/badge/Axios-1.11.0-green.svg)
![CSS3](https://img.shields.io/badge/CSS3-Modern-orange.svg)

## 🚀 Quick Start

### Prerequisites

- Node.js (version 12 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/fkaltman/zooz.git
   cd zooz
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Built With

- **React** - Frontend framework
- **Axios** - HTTP client for API requests
- **Yelp Fusion API** - Zoo and attraction data
- **CSS3** - Modern styling with flexbox and grid
- **Create React App** - Build tooling and development environment

## 🎯 How It Works

1. **Search** - Enter any location (city, state, address)
2. **Discover** - Browse zoo results with photos and details
3. **Navigate** - Click addresses to open Google Maps for directions
4. **Explore** - Hover over cards for interactive animations

## 📱 Screenshots

### Desktop View

Clean, card-based layout with hover effects and smooth animations.

### Mobile View

Responsive design that adapts beautifully to all screen sizes.

## 🔧 Available Scripts

### Development

```bash
npm start          # Start development server
npm test           # Run test suite
npm run build      # Build for production
npm run eject      # Eject from Create React App (one-way operation)
```

## 🚀 Deployment

This app is deployed using [Surge.sh](https://surge.sh/) for fast, simple static hosting.

### Deploy to Surge

```bash
npm run build      # Build the production version
npm install -g surge  # Install surge globally (if not already installed)
surge build/       # Deploy the build folder
```

The live application is available at: [zooz.surge.sh](https://zooz.surge.sh)

## 🌟 Key Components

- **App.js** - Main application component and state management
- **Search.jsx** - Location search input with form handling
- **ZooCards.js** - Grid display of zoo results with Google Maps integration
- **api.js** - Yelp API integration with CORS proxy

## 🔗 API Integration

This app uses the Yelp Fusion API to fetch zoo and wildlife attraction data. The API provides:

- Business listings and details
- High-quality photos
- Address and location information
- Ratings and reviews

## 🙏 Acknowledgments

- Yelp Fusion API for providing comprehensive business data
- React community for excellent documentation and support
- Create React App team for the development environment
- Surge.sh for simple and fast static site deployment

<br><br>

<p>Made with ❤️ for my Elsie who loves animals.</p>

