using System.IO;
using UnityEngine;

public class SaveManager : MonoBehaviour
{
    public static SaveManager Instance;

    private string savePath;

    public PlayerData playerData;

    private void Awake()
    {
        if (Instance == null)
        {
            Instance = this;
            DontDestroyOnLoad(gameObject);
        }
        else
        {
            Destroy(gameObject);
            return;
        }

        savePath = Path.Combine(Application.persistentDataPath, "playerData.json");

        Load();
    }

    public void Save()
    {
        string json = JsonUtility.ToJson(playerData, true);
        File.WriteAllText(savePath, json);

        Debug.Log($"Game Saved! Path: {savePath}");
    }

    public void Load()
    {
        if (File.Exists(savePath))
        {
            string json = File.ReadAllText(savePath);
            playerData = JsonUtility.FromJson<PlayerData>(json);

            Debug.Log($"Save Loaded! Path: {savePath}");
        }
        else
        {
            playerData = new PlayerData();

            playerData.xp = 0;
            playerData.completedMissions = 0;
            playerData.unlockedMissions.Add(1);

            Save();

            Debug.Log("New Save Created!");
        }
    }

    public void ResetSave()
    {
        if (File.Exists(savePath))
        {
            File.Delete(savePath);
        }

        playerData = new PlayerData();
        playerData.unlockedMissions.Add(1);

        Save();

        Debug.Log("Save Reset!");
    }
}