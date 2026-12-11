"use client";

import { useState } from "react";
import Card from "@/components/common/Card";
import Dropdown from "@/components/common/Dropdown";
import { VERIFY_PICKER, VERIFY_RECORDS } from "@/constants/verifyRecord";
import { formatIsoDate } from "@/utils/dates";
import RecordSummaryCard from "./RecordSummaryCard";

const RECORD_OPTIONS = VERIFY_RECORDS.map((record) => ({
  value: record.id,
  label: `${record.title} · ${formatIsoDate(record.date)}`,
}));

/**
 * Record picker plus the summary of the chosen record.
 */
export default function VerifyRecordPanel() {
  const [recordId, setRecordId] = useState(VERIFY_RECORDS[0].id);
  const record = VERIFY_RECORDS.find((item) => item.id === recordId) || VERIFY_RECORDS[0];

  return (
    <>
      <Card hover={false} className="sm:p-6">
        <h2 className="font-fontPrimary text-base font-semibold text-textPrimary sm:text-lg">
          {VERIFY_PICKER.title}
        </h2>
        <Dropdown
          options={RECORD_OPTIONS}
          value={recordId}
          onChange={setRecordId}
          ariaLabel={VERIFY_PICKER.ariaLabel}
          icon={VERIFY_PICKER.icon}
          size="lg"
          className="mt-3"
        />
      </Card>

      <RecordSummaryCard record={record} />
    </>
  );
}
