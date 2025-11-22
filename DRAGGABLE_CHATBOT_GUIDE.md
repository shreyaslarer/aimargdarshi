# Draggable Chatbot Button - iPhone Assistive Touch Style

## Overview
A professional, draggable floating chatbot button that mimics iPhone's Assistive Touch functionality. Users can move it anywhere on the screen and tap to open the AI assistant.

## Features

### 🎯 Core Functionality
- **Draggable**: Move the button anywhere on screen
- **Snap to Edge**: Automatically snaps to left or right edge when released
- **Tap to Open**: Single tap opens the chatbot
- **Smooth Animations**: Professional spring animations and scaling effects
- **Custom Image**: Uses your chatbot.png image
- **Always Accessible**: Floats above all content with high z-index

### 🎨 Professional Design
- **Circular Button**: 70x70px perfect circle
- **Shadow Effects**: Dynamic shadows that intensify when dragging
- **Scale Animation**: Subtle scale-up when touched
- **Edge Snapping**: Smart positioning to nearest edge
- **Boundary Detection**: Stays within screen bounds
- **White Border**: Clean 3px white border for visibility

### 📱 User Experience
- **Intuitive**: Works exactly like iPhone's Assistive Touch
- **Non-Intrusive**: Can be moved out of the way
- **Always Available**: Accessible from any screen
- **Smooth Interactions**: Native-feeling animations
- **Visual Feedback**: Scales and shadows respond to touch

## Implementation

### File Structure
```
components/
└── DraggableChatbot.tsx       # Main draggable button component
    └── chatbot.png             # Your custom chatbot image

app/
└── dashboard.tsx               # Added to dashboard (can add to any screen)
```

### How It Works

1. **Pan Responder**: Handles touch and drag gestures
2. **Animated.ValueXY**: Tracks X and Y position
3. **Boundary Checking**: Ensures button stays on screen
4. **Edge Snapping**: Calculates nearest edge and animates to it
5. **Tap Detection**: Minimal movement triggers navigation

### Key Parameters

```typescript
const BUTTON_SIZE = 70;          // Button diameter
const EDGE_MARGIN = 10;          // Distance from screen edge
const SCREEN_WIDTH = width;      // Device screen width
const SCREEN_HEIGHT = height;    // Device screen height
```

### Initial Position
- **X**: Right edge (SCREEN_WIDTH - BUTTON_SIZE - 20)
- **Y**: Middle of screen (SCREEN_HEIGHT / 2)

## Usage

### Adding to Any Screen

```typescript
import DraggableChatbot from '../components/DraggableChatbot';

export default function YourScreen() {
  return (
    <View style={{ flex: 1 }}>
      {/* Your screen content */}
      
      {/* Add at the end, before closing View */}
      <DraggableChatbot />
    </View>
  );
}
```

### Currently Implemented In
- ✅ Dashboard (app/dashboard.tsx)

### Recommended Screens to Add
- Learning Hub
- Career Guide
- Resources
- Colleges
- Profile
- Any main navigation screen

## Customization

### Change Button Size
```typescript
const BUTTON_SIZE = 80; // Increase to 80px
```

### Change Initial Position
```typescript
// Start at top-right
const pan = useRef(new Animated.ValueXY({ 
  x: SCREEN_WIDTH - BUTTON_SIZE - 20, 
  y: 100 
})).current;
```

### Change Colors
```typescript
// In styles
shadowContainer: {
  backgroundColor: '#8b5cf6', // Purple background
  // ...
}
```

### Change Image
Replace `components/chatbot.png` with your custom image

### Adjust Snap Behavior
```typescript
// Snap to top/bottom instead of left/right
const finalY = currentY < SCREEN_HEIGHT / 2 
  ? EDGE_MARGIN 
  : maxY;
```

## Animation Details

### Scale Animation
- **Touch**: Scales to 1.1 (10% larger)
- **Release**: Springs back to 1.0
- **Duration**: Smooth spring animation

### Shadow Animation
- **Normal**: shadowOpacity: 0.3, shadowRadius: 8
- **Dragging**: shadowOpacity: 0.5, shadowRadius: 12
- **Elevation**: 8 (normal), 12 (dragging)

### Position Animation
- **Type**: Spring animation
- **Tension**: 50
- **Friction**: 7
- **Result**: Smooth, natural movement

## Technical Details

### Z-Index Layering
```typescript
zIndex: 9999  // Ensures button is always on top
```

### Touch Handling
- **onStartShouldSetPanResponder**: Always captures touch
- **onMoveShouldSetPanResponder**: Allows dragging
- **onPanResponderGrant**: Handles touch start
- **onPanResponderMove**: Tracks movement
- **onPanResponderRelease**: Handles release and snapping

### Tap vs Drag Detection
```typescript
// If movement is less than 5px, it's a tap
if (Math.abs(gesture.dx) < 5 && Math.abs(gesture.dy) < 5) {
  router.push('/chatbot'); // Open chatbot
}
```

## Best Practices

### ✅ Do
- Add to main navigation screens
- Keep button size between 60-80px
- Use high-quality images
- Test on different screen sizes
- Ensure button doesn't cover important UI

### ❌ Don't
- Add to modal screens (conflicts with gestures)
- Make button too large (obstructs content)
- Use low-resolution images
- Disable dragging (defeats the purpose)
- Add to every single screen (can be annoying)

## Troubleshooting

### Button Not Dragging
- Check if PanResponder is properly set up
- Ensure useNativeDriver is false for position animations
- Verify no other gesture handlers are conflicting

### Button Goes Off Screen
- Check boundary calculations
- Verify SCREEN_HEIGHT accounts for navigation bars
- Adjust maxY calculation

### Tap Not Working
- Verify gesture.dx and gesture.dy thresholds
- Check if router.push path is correct
- Ensure activeOpacity is not too low

### Image Not Showing
- Verify image path: `require('../components/chatbot.png')`
- Check image file exists
- Ensure image is not too large (optimize if needed)

## Performance

- **Optimized**: Uses native driver where possible
- **Smooth**: 60fps animations
- **Lightweight**: Minimal re-renders
- **Efficient**: Only updates position on drag

## Accessibility

- **Touch Target**: 70x70px exceeds minimum 44x44px
- **Visual Feedback**: Clear scale and shadow changes
- **Intuitive**: Familiar interaction pattern
- **Always Visible**: High contrast with background

## Future Enhancements

- [ ] Haptic feedback on drag/snap
- [ ] Long-press for quick actions menu
- [ ] Customizable snap positions (corners, edges)
- [ ] Minimize/expand animation
- [ ] Badge for unread messages
- [ ] Pulse animation to draw attention
- [ ] Remember last position (AsyncStorage)
- [ ] Different images for different states

---

**Professional Implementation for Aim Margdarshi Platform**
