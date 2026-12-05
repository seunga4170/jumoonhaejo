const authClient = window.supabase?.createClient(
  "https://bvwnmbhxlwezgcwgbyyd.supabase.co",
  "sb_publishable_Bpy45qwfp28bTPvOd2gzVA_VE4yBD-J"
);

async function getAuthSession() {
  if (!authClient) throw new Error("Supabase SDK unavailable");
  const { data, error } = await authClient.auth.getSession();
  if (error) throw error;
  return data.session;
}

function readAccountProfile(values) {
  if (!values) return null;
  const nickname = typeof values.nickname === "string" ? values.nickname.trim() : "";
  const height = Number(values.height);
  const weight = Number(values.weight);
  const sex = values.sex;
  if (!nickname || nickname.length > 24 ||
      !Number.isFinite(height) || height < 100 || height > 250 ||
      !Number.isFinite(weight) || weight < 30 || weight > 350 ||
      !["female", "male"].includes(sex)) return null;
  return { nickname, height, weight, sex };
}
