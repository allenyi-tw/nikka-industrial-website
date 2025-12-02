import { describe, it, expect, beforeEach } from "vitest";
import { appRouter } from "./routers";
import * as db from "./db";
import type { TrpcContext } from "./_core/context";

// Mock context for testing
const createMockContext = (user: TrpcContext["user"] = null): TrpcContext => ({
  req: {} as any,
  res: {} as any,
  user,
});

describe("Inquiry Submission", () => {
  it("should accept valid inquiry submission", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const validInquiry = {
      companyName: "Test Distributor Ltd",
      contactName: "John Smith",
      email: "john@testdistributor.com",
      phone: "+1 234 567 8900",
      country: "United States",
      productCategory: "Buckles",
      message: "We are interested in your stainless steel buckles for luxury handbags. Please provide pricing for MOQ 1000 units.",
    };

    const result = await caller.inquiries.submit(validInquiry);

    expect(result.success).toBe(true);
    expect(result.inquiryId).toBeDefined();
    expect(typeof result.inquiryId).toBe("number");
  });

  it("should reject inquiry with missing required fields", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const invalidInquiry = {
      companyName: "",
      contactName: "John Smith",
      email: "john@test.com",
      message: "Test message",
    };

    await expect(
      caller.inquiries.submit(invalidInquiry as any)
    ).rejects.toThrow();
  });

  it("should reject inquiry with invalid email", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const invalidInquiry = {
      companyName: "Test Company",
      contactName: "John Smith",
      email: "invalid-email",
      message: "Test message that is long enough",
    };

    await expect(
      caller.inquiries.submit(invalidInquiry as any)
    ).rejects.toThrow();
  });

  it("should reject inquiry with message too short", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const invalidInquiry = {
      companyName: "Test Company",
      contactName: "John Smith",
      email: "john@test.com",
      message: "Short",
    };

    await expect(
      caller.inquiries.submit(invalidInquiry as any)
    ).rejects.toThrow();
  });

  it("should accept inquiry without optional fields", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const minimalInquiry = {
      companyName: "Minimal Test Company",
      contactName: "Jane Doe",
      email: "jane@minimal.com",
      message: "This is a minimal inquiry with only required fields provided.",
    };

    const result = await caller.inquiries.submit(minimalInquiry);

    expect(result.success).toBe(true);
    expect(result.inquiryId).toBeDefined();
  });
});

describe("Inquiry Management (Admin)", () => {
  const mockAdminUser = {
    id: 1,
    openId: "admin-123",
    name: "Admin User",
    email: "admin@nikkaindustrial.com",
    role: "admin" as const,
    loginMethod: "oauth",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const mockRegularUser = {
    ...mockAdminUser,
    id: 2,
    openId: "user-456",
    role: "user" as const,
  };

  it("should allow admin to view all inquiries", async () => {
    const ctx = createMockContext(mockAdminUser);
    const caller = appRouter.createCaller(ctx);

    const inquiries = await caller.inquiries.getAll();

    expect(Array.isArray(inquiries)).toBe(true);
  });

  it("should prevent non-admin from viewing inquiries", async () => {
    const ctx = createMockContext(mockRegularUser);
    const caller = appRouter.createCaller(ctx);

    await expect(caller.inquiries.getAll()).rejects.toThrow("Unauthorized");
  });

  it("should prevent unauthenticated users from viewing inquiries", async () => {
    const ctx = createMockContext(null);
    const caller = appRouter.createCaller(ctx);

    await expect(caller.inquiries.getAll()).rejects.toThrow();
  });

  it("should allow admin to update inquiry status", async () => {
    const ctx = createMockContext(mockAdminUser);
    const caller = appRouter.createCaller(ctx);

    // First create an inquiry
    const publicCtx = createMockContext();
    const publicCaller = appRouter.createCaller(publicCtx);
    
    const inquiry = await publicCaller.inquiries.submit({
      companyName: "Status Test Company",
      contactName: "Test User",
      email: "test@status.com",
      message: "Testing status update functionality",
    });

    // Then update its status
    const result = await caller.inquiries.updateStatus({
      id: inquiry.inquiryId,
      status: "contacted",
    });

    expect(result.success).toBe(true);
  });

  it("should prevent non-admin from updating inquiry status", async () => {
    const ctx = createMockContext(mockRegularUser);
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.inquiries.updateStatus({
        id: 1,
        status: "contacted",
      })
    ).rejects.toThrow("Unauthorized");
  });
});

describe("Product Categories", () => {
  it("should have 12 major categories", async () => {
    const { PRODUCT_CATEGORIES } = await import("../shared/products");
    
    expect(PRODUCT_CATEGORIES).toHaveLength(12);
  });

  it("should have 70 total subcategories", async () => {
    const { getAllSubcategories } = await import("../shared/products");
    
    const subcategories = getAllSubcategories();
    expect(subcategories).toHaveLength(70);
  });

  it("should have valid category structure", async () => {
    const { PRODUCT_CATEGORIES } = await import("../shared/products");
    
    PRODUCT_CATEGORIES.forEach((category) => {
      expect(category.id).toBeDefined();
      expect(category.name).toBeDefined();
      expect(category.description).toBeDefined();
      expect(Array.isArray(category.subcategories)).toBe(true);
      expect(category.subcategories.length).toBeGreaterThan(0);
      
      category.subcategories.forEach((sub) => {
        expect(sub.id).toBeDefined();
        expect(sub.name).toBeDefined();
      });
    });
  });
});
