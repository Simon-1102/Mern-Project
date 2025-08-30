import { Box, Container, Text, VStack } from "@chakra-ui/react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Container maxW="1140px" px={4}>
      <VStack spacing={8} minH="100vh" justify="space-between">
        <Box w="full">
          <Navbar/>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreatePage />} />
          </Routes>
        </Box>

        <Box w="full" py={4} borderTop="1px" borderColor="gray.200" textAlign="center">
          <Text fontSize="sm" color="gray.500">
            🛍️ MyStore — Built by <b>Simon Paul</b>
          </Text>
        </Box>
      </VStack>
    </Container>
  );
}

export default App;
