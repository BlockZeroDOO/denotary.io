export interface IChangelog {
  _id: string
  version: string
  status: string
  description: string
  updateCreatedAt: string
  createdAt: string
  updatedAt: string
}

export const getChangelog = async (page: number): Promise<IChangelog[]> => {
  try {
    const response = await fetch(`https://adm.globalforce.io/api/updates?limit=20&page=${page}`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const { data } = await response.json();
    return data as IChangelog[];
  } catch (err) {
    console.error(err);
    throw err;
  }
}
