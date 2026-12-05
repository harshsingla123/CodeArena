// Code runs on a self-hosted Piston server, reached through our backend
// (POST /api/code/execute). See docker-compose.yml.
import axiosInstance from "./axios";

/**
 * @param {string} language - programming language
 * @param {string} code - source code to execute
 * @returns {Promise<{success:boolean, output?:string, error?: string}>}
 */
export async function executeCode(language, code) {
  try {
    const { data } = await axiosInstance.post("/code/execute", { language, code });
    return data;
  } catch (error) {
    // The backend answers errors in the same { success, error } shape.
    const data = error.response?.data;
    if (data?.error) return { success: false, output: data.output, error: data.error };

    return {
      success: false,
      error: `Failed to execute code: ${error.message}`,
    };
  }
}
