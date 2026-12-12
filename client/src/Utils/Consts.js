export const clipPath = {
  // Card function taking a dynamic pixel value
  card: (clip) => ({
    clipPath: `polygon(${clip}px 0%, 100% 0%, 100% calc(100% - ${clip}px), calc(100% - ${clip}px) 100%, 0% 100%, 0% ${clip}px)`
  }),
  
  // Static badge style object
  badge: {
    clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)"
  },
  
  // Static button style object
  button: {
    clipPath: "polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px)"
  },
};