import request from "supertest";
import { Response } from "supertest";
import app from "../src/app";


describe("GET /api/v1/health", () => {
    it("should return server health status", async () => {

        // Act
        const response: Response = await request(app).get("/api/v1/health");

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.status).toBe("OK");
        expect(response.body).toHaveProperty("uptime");
        expect(response.body).toHaveProperty("timestamp");
        expect(response.body).toHaveProperty("version");
    });
});

describe("GET /api/v1/portfolio/performance", () => {
    it("should return portfolio performance when values are provided", async () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 12000;

        // Act
        const response: Response = await request(app).get(
            `/api/v1/portfolio/performance?initialInvestment=${initialInvestment}&currentValue=${currentValue}`
        );

        // Assert
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("initialInvestment", 10000);
        expect(response.body).toHaveProperty("currentValue", 12000);
        expect(response.body).toHaveProperty("profitOrLoss", 2000);
        expect(response.body).toHaveProperty("percentageChange", 20);
        expect(response.body).toHaveProperty("performanceSummary");
    });

    it("should return no change summary when values are equal", async () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 10000;

        // Act
        const response: Response = await request(app).get(
            `/api/v1/portfolio/performance?initialInvestment=${initialInvestment}&currentValue=${currentValue}`
        );

        // Assert
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("profitOrLoss", 0);
        expect(response.body).toHaveProperty("percentageChange", 0);
        expect(String(response.body.performanceSummary).toLowerCase()).toContain("did not change");
    });
});
