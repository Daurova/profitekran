import { Box, Image } from '@mantine/core';

export const Chrome2027 : React.FC= () => {
  return (
    <Box
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
      }}
    >
      {/* Снежинка 1 */}
      <Box style={{ position: 'relative', animation: 'spin 25s linear infinite' }}>
        <Image 
          src="/snowflake.svg" // <-- УКАЖИ ТОЧНОЕ ИМЯ ФАЙЛА
          w={150} 
          h={150} 
          style={{ 
            filter: 'drop-shadow(3px 5px 2px rgba(0,0,0,0.5)) contrast(1.5) brightness(1.2)', 
          }} 
        />
      </Box>

      {/* Снежинка 2 */}
      <Box style={{ position: 'relative', animation: 'spin 30s linear infinite reverse' }}>
        <Image 
          src="/snowflake.svg" // <-- УКАЖИ ТОЧНОЕ ИМЯ ФАЙЛА
          w={200} 
          h={200} 
          style={{ 
            filter: 'drop-shadow(3px 5px 2px rgba(0,0,0,0.5)) contrast(1.5) brightness(1.2)', 
          }} 
        />
      </Box>

      {/* Снежинка 3 */}
      <Box style={{ position: 'relative', animation: 'spin 20s linear infinite' }}>
        <Image 
          src="/snowflake.svg" // <-- УКАЖИ ТОЧНОЕ ИМЯ ФАЙЛА
          w={130} 
          h={130} 
          style={{ 
            filter: 'drop-shadow(3px 5px 2px rgba(0,0,0,0.5)) contrast(1.5) brightness(1.2)', 
          }} 
        />
      </Box>

      {/* CSS для вращения */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </Box>
  );
};