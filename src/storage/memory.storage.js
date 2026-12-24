export function createMemoryStorage(initialRecords = []) {
  const records = new Map(
    initialRecords.map((record) => [record.id, structuredClone(record)]),
  );

  async function findAll() {
    return Array.from(records.values(), (record) => structuredClone(record));
  }

  async function findById(id) {
    const record = records.get(id);

    return record ? structuredClone(record) : null;
  }

  async function create(record) {
    const storedRecord = structuredClone(record);

    records.set(storedRecord.id, storedRecord);

    return structuredClone(storedRecord);
  }

  async function update(id, updates) {
    const existingRecord = records.get(id);

    if (!existingRecord) return null;

    const updatedRecord = {
      ...existingRecord,
      ...structuredClone(updates),
    };

    records.set(id, updatedRecord);

    return structuredClone(updatedRecord);
  }

  async function remove(id) {
    const existingRecord = records.get(id);

    if (!existingRecord) return null;

    records.delete(id);

    return structuredClone(existingRecord);
  }

  return {
    findAll,
    findById,
    create,
    update,
    remove,
  };
}
