# React Interview Problems - Complete Solution

A comprehensive React application demonstrating two complex interview problems with full implementations using React, JavaScript, and Tailwind CSS.

## 🎯 Problems Included

### Problem 1: CSV Supplier Rate Comparison
- CSV file upload with drag-and-drop
- Heat map visualization (green → yellow → red)
- Percentage difference calculations
- Column freeze (Excel-like)
- Column sorting (asc/desc)
- Column hide/show toggles

### Problem 2: Hierarchical Tree Table
- 4-level hierarchy display
- Expandable/collapsible nodes
- Visual depth indicators
- Color-coded hierarchy levels
- Expand All / Collapse All

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

### 3. Open Browser

Visit `http://localhost:5173` (or the port shown in terminal)

## 📦 What's Included

```
interview-problems-project/
├── public/
│   └── sample-data.csv          # Sample CSV for testing Problem 1
├── src/
│   ├── interview-problems-demo.jsx  # Main navigation
│   ├── problem1-app.jsx            # Problem 1 container
│   ├── problem1-csv-upload.jsx     # CSV upload component
│   ├── problem1-table.jsx          # Advanced table with features
│   ├── problem2-app.jsx            # Problem 2 container
│   ├── problem2-tree-table.jsx     # Hierarchical tree table
│   ├── App.jsx                     # Root component
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Tailwind CSS
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🎨 Features Breakdown

### Problem 1 Features

#### ✅ Heat Map Coloring
- Green = Minimum supplier rate
- Yellow = Medium values
- Red = Maximum supplier rate
- Colors calculated per row

#### ✅ Percentage Differences
- Shows % difference from estimated rate
- Displayed below each supplier rate
- Positive (red) and negative (green) values

#### ✅ Column Freeze
- Click lock icon to freeze columns
- Frozen columns stay visible during scroll
- Excel-like behavior

#### ✅ Column Sorting
- Click arrow icons to sort
- Supports ascending/descending/none
- Works with numbers and text

#### ✅ Column Visibility
- Toggle eye icons to hide/show columns
- Focus on specific suppliers

### Problem 2 Features

#### ✅ 4-Level Hierarchy
- Category (Level 0)
- Sub Category 1 (Level 1)
- Sub Category 2 (Level 2)
- Item Code (Level 3)

#### ✅ Expand/Collapse
- Click chevrons to expand/collapse
- Smooth animations
- Selective expansion

#### ✅ Visual Hierarchy
- Indentation shows depth
- Color-coded levels
- Clear parent-child relationships

## 🧪 Testing the Application

### Testing Problem 1

1. Click "Problem 1" card
2. Upload `public/sample-data.csv`
3. Test features:
   - Observe heat map colors
   - Check percentage differences
   - Try sorting columns
   - Freeze some columns and scroll
   - Hide/show columns

### Testing Problem 2

1. Click "Problem 2" card
2. Expand "Aerospace Parts"
3. Test features:
   - Expand nested levels
   - Click "Expand All"
   - Click "Collapse All"
   - Verify all data displays correctly

## 📝 CSV File Format

For Problem 1, your CSV should have these columns:

```csv
Item Code,Material,Quantity,Estimated Rate,Supplier 1,Supplier 2,Supplier 3,Supplier 4,Supplier 5
```

A sample file is provided in `public/sample-data.csv`

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **JavaScript** - Programming language

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎓 Learning Points

### Problem 1 Demonstrates
- File handling in React
- CSV parsing
- Complex state management
- Dynamic styling
- Advanced table features
- Performance optimization

### Problem 2 Demonstrates
- Hierarchical data structures
- Recursive rendering
- Tree flattening algorithms
- Complex UI interactions

## 🌟 Key Features

- ✅ Production-ready code
- ✅ Clean, readable structure
- ✅ Responsive design
- ✅ Smooth animations
- ✅ Professional UI/UX
- ✅ Well documented

## 💡 Customization

### Change Colors

Find and replace color classes:
```jsx
// Primary color
"indigo-600" → "blue-600"
"indigo-100" → "blue-100"
```

### Modify Heat Map

Edit `getHeatMapColor()` in `problem1-table.jsx`:
```jsx
// Current: Green → Yellow → Red
// Change RGB values to customize
```

## 🐛 Troubleshooting

### Issue: Tailwind styles not working
**Solution:** Restart dev server with `npm run dev`

### Issue: Icons not showing
**Solution:** Run `npm install lucide-react`

### Issue: CSV not parsing
**Solution:** 
- Check file encoding (UTF-8)
- Verify column headers match expected format
- No special characters in data

## 📚 Project Structure Explained

```
src/
├── interview-problems-demo.jsx    # Navigation between problems
├── problem1-app.jsx               # Manages CSV data state
├── problem1-csv-upload.jsx        # File upload UI & parser
├── problem1-table.jsx             # Table with all features
├── problem2-app.jsx               # Tree table container
└── problem2-tree-table.jsx        # Tree rendering logic
```

## ✅ Production Checklist

- ✅ All features implemented
- ✅ Responsive design
- ✅ Error handling
- ✅ Clean code
- ✅ Performance optimized
- ✅ Well documented
- ✅ Production build tested

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` folder.

### Deploy Options

- **Vercel:** `npm i -g vercel && vercel`
- **Netlify:** Drag `dist/` folder to Netlify
- **GitHub Pages:** Configure in repository settings

## 📄 License

MIT License - Free to use for personal and commercial projects

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Test with the provided sample data

---

**Built with ❤️ for interview success!**

*Production-ready • Well-documented • Feature-complete*
