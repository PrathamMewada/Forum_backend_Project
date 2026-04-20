export class ApiResponse {

  public static successNoResponse() {
    return {
      status: 200,
      message: "Success",
      items: []
    };
  }

  public static errorResponse(message: string, errorStatus: number) {
    return {
      status: errorStatus,
      message: message,
      items: []
    };
  }
}