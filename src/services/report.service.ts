/**
 * Machine Report Service
 * ----------------------
 * Provides functionality for submitting machine issue reports
 * to the backend API.
 *
 * Responsibilities:
 * - Define data structures for machine report requests and responses
 * - Send machine report data to the backend for storage
 */

/**
 * MachineReportPayload
 * --------------------
 * Represents the data sent to the backend when submitting a machine report.
 *
 * Properties:
 * - machineName: string
 *   Name of the machine being reported
 * - location: string
 *   Location of the machine
 * - issue: string
 *   Description of the problem or issue
 */
export interface MachineReportPayload {
  machineName: string;
  location: string;
  issue: string;
}

/**
 * MachineReport
 * -------------
 * Represents a machine report returned from the backend.
 *
 * Properties:
 * - id: number
 *   Unique identifier for the report
 * - machineName: string
 *   Name of the machine
 * - location: string
 *   Location of the machine
 * - issue: string
 *   Description of the issue
 * - createdAt: string
 *   Timestamp of when the report was created
 */
export interface MachineReport extends MachineReportPayload {
  id: number;
  createdAt: string;
}

/**
 * submitMachineReport
 * -------------------
 * Sends a machine issue report to the backend.
 *
 * Parameters:
 * - payload: MachineReportPayload
 *   The report data to submit
 *
 * Returns:
 * - Promise<MachineReport>
 *   The saved machine report returned by the backend
 *
 * Exceptions:
 * - Throws an error if the request fails
 */
export async function submitMachineReport(payload: MachineReportPayload) {
  const response = await fetch("/api/reports", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Failed to submit machine report");
  }

  return (await response.json()) as MachineReport;
}
